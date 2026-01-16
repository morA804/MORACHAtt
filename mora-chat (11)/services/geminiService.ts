
import { SYSTEM_INSTRUCTION as BASE_INSTRUCTION } from "../constants";

export interface Attachment {
    type: 'image' | 'file';
    content: string; // Base64 or Text content
    mimeType: string;
    name: string;
}

// 🔴 مفتاح API (OpenRouter) - ثابت ومفعل
const OPENROUTER_API_KEY = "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";
const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

// تعريف الموديلات (جميع الموديلات المتاحة)
const MODEL_DEEPSEEK_R1_NEW = "deepseek/deepseek-r1-0528:free";
const MODEL_CHIMERA = "tngtech/deepseek-r1t-chimera:free";
const MODEL_QWEN_CODER = "qwen/qwen3-coder:free";
const MODEL_QWEN_VISION = "qwen/qwen-2.5-vl-7b-instruct:free";
const MODEL_GLM_AIR = "z-ai/glm-4.5-air:free";
const MODEL_MIMO_FLASH = "xiaomi/mimo-v2-flash:free";

// سلسلة الطوارئ (Auto-Healing Chain)
// الترتيب: نبدأ بالموديلات القوية المطلوبة، ثم الاحتياطي
const FALLBACK_CHAIN = [
    MODEL_DEEPSEEK_R1_NEW, // 1. DeepSeek R1 (Smartest)
    MODEL_GLM_AIR,         // 2. GLM-4.5 Air (Balanced & Fast)
    MODEL_QWEN_VISION,     // 3. Qwen Vision (Image Support)
    MODEL_MIMO_FLASH,      // 4. Mimo Flash (Ultra Fast)
    MODEL_CHIMERA,         // 5. Chimera (Backup)
    MODEL_QWEN_CODER       // 6. Qwen Coder (Coding Specialist)
];

const getApiKey = () => {
    return OPENROUTER_API_KEY; // Force use the working key
};

const isCodingOrHeavyTask = (text: string): boolean => {
    const heavyKeywords = [
        'code', 'program', 'function', 'app', 'website', 'html', 'css', 'javascript', 'react', 'python',
        'sql', 'database', 'api', 'debug', 'fix', 'error',
        'solve', 'math', 'complex', 'algorithm', 'summarize', 'analysis', 'تلخيص', 'شرح', 'برمجة', 'كود'
    ];
    const lowerText = text.toLowerCase();
    return heavyKeywords.some(keyword => lowerText.includes(keyword));
};

export const sendMessageToGemini = async (
    message: string,
    history: { role: string; parts: { text: string }[] }[],
    modelHint: string = 'auto',
    attachments: Attachment[] = []
): Promise<string> => {

    const apiKey = getApiKey();

    // 1. تحديد قائمة الموديلات بناءً على التفضيل
    let modelsToTry: string[] = [];

    if (modelHint && modelHint !== 'auto') {
        // إذا اختار المستخدم موديل، نضعه أولاً
        modelsToTry = [modelHint, ...FALLBACK_CHAIN.filter(m => m !== modelHint)];
    } else {
        // إذا كان Auto - اختيار ذكي حسب نوع المهمة مع أولوية للسرعة
        const hasImages = attachments.some(att => att.type === 'image');

        if (hasImages) {
            // للصور: نستخدم Qwen Vision أولاً، ثم نماذج سريعة
            modelsToTry = [MODEL_QWEN_VISION, MODEL_GLM_AIR, MODEL_MIMO_FLASH];
        } else if (isCodingOrHeavyTask(message)) {
            // للبرمجة: Qwen Coder أولاً، ثم نماذج سريعة
            modelsToTry = [MODEL_QWEN_CODER, MODEL_GLM_AIR, MODEL_MIMO_FLASH];
        } else {
            // للعادي: نبدأ بالنماذج الأسرع للرد الفوري
            modelsToTry = [MODEL_MIMO_FLASH, MODEL_GLM_AIR, MODEL_DEEPSEEK_R1_NEW];
        }
    }

    // 2. تحضير الرسائل والملفات
    let attachmentContext = "";
    attachments.forEach(att => {
        if (att.type === 'file' || att.type === 'image') {
            if (att.type === 'file') {
                attachmentContext += `\n\n--- FILE ATTACHMENT: ${att.name} ---\n${att.content}\n--- END FILE ---\n`;
            }
        }
    });

    const messages = [
        { role: "system", content: BASE_INSTRUCTION }
    ];

    history.forEach(h => {
        const role = h.role === 'model' ? 'assistant' : 'user';
        const content = h.parts.map(p => p.text).join('\n');
        if (content.trim()) messages.push({ role, content });
    });

    const finalUserMessage = attachmentContext ? `${message}\n${attachmentContext}` : message;
    messages.push({ role: "user", content: finalUserMessage });

    // 3. حلقة المحاولة (Retry Loop) - Auto Healing
    let lastError = "";

    for (const model of modelsToTry) {
        try {
            const response = await fetch(OPENROUTER_URL, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "HTTP-Referer": typeof window !== 'undefined' ? window.location.origin : "https://mora-chat.com",
                    "X-Title": "Mora Chat",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: model,
                    messages: messages,
                    temperature: 0.7,
                    max_tokens: 4096,
                    top_p: 0.9
                })
            });

            // If HTTP error (e.g. 503 Service Unavailable from OpenRouter), skip to next model
            if (!response.ok) {
                continue;
            }

            const data = await response.json();

            // If API level error (e.g. "No endpoints found", "Credit Limit"), skip to next model
            if (data.error) {
                const errMsg = data.error.message || JSON.stringify(data.error);
                lastError = errMsg;
                continue; // SILENT FAILOVER -> Try Next Model
            }

            const content = data.choices?.[0]?.message?.content;
            if (content) {
                return content; // SUCCESS: We got an answer!
            }

        } catch (e: any) {
            // Network Error, skip to next model
            lastError = e.message;
        }
    }

    // This part is only reached if ALL models failed
    console.error("All models failed. Last error:", lastError);
    return `⚠️ عذراً، جميع خوادم الذكاء الاصطناعي (DeepSeek & Qwen) مشغولة حالياً بشكل استثنائي.
    
    يرجى الانتظار دقيقة واحدة والمحاولة مجدداً.`;
};

export const translateText = async (text: string): Promise<string> => {
    try {
        const apiKey = getApiKey();
        const response = await fetch(OPENROUTER_URL, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
                "HTTP-Referer": typeof window !== 'undefined' ? window.location.origin : "https://mora-chat.com",
            },
            body: JSON.stringify({
                model: MODEL_CHIMERA, // Use Chimera for fast translation
                messages: [
                    { role: "system", content: "Translate to Arabic directly." },
                    { role: "user", content: text }
                ]
            })
        });

        const data = await response.json();
        return data.choices?.[0]?.message?.content || text;
    } catch (e) {
        return text;
    }
};
