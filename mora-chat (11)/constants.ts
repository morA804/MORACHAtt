
import { Country, PlanDetails, PlanType } from './types';

export const COUNTRIES: Country[] = [
    // Top Priority
    { name: 'مصر', code: 'EG', flag: '🇪🇬', currency: 'ج.م', currencyFactor: 50, phoneCode: '+20' },
    { name: 'الولايات المتحدة', code: 'US', flag: '🇺🇸', currency: '$', currencyFactor: 1, phoneCode: '+1' },
    { name: 'السعودية', code: 'SA', flag: '🇸🇦', currency: 'ر.س', currencyFactor: 3.75, phoneCode: '+966' },

    // Mixed Arab & International
    { name: 'الإمارات', code: 'AE', flag: '🇦🇪', currency: 'د.إ', currencyFactor: 3.67, phoneCode: '+971' },
    { name: 'ألمانيا', code: 'DE', flag: '🇩🇪', currency: '€', currencyFactor: 0.92, phoneCode: '+49' },
    { name: 'الكويت', code: 'KW', flag: '🇰🇼', currency: 'د.ك', currencyFactor: 0.31, phoneCode: '+965' },
    { name: 'فرنسا', code: 'FR', flag: '🇫🇷', currency: '€', currencyFactor: 0.92, phoneCode: '+33' },
    { name: 'قطر', code: 'QA', flag: '🇶🇦', currency: 'ر.ق', currencyFactor: 3.64, phoneCode: '+974' },
    { name: 'إيطاليا', code: 'IT', flag: '🇮🇹', currency: '€', currencyFactor: 0.92, phoneCode: '+39' },
    { name: 'البحرين', code: 'BH', flag: '🇧🇭', currency: 'د.ب', currencyFactor: 0.38, phoneCode: '+973' },
    { name: 'إسبانيا', code: 'ES', flag: '🇪🇸', currency: '€', currencyFactor: 0.92, phoneCode: '+34' },
    { name: 'عمان', code: 'OM', flag: '🇴🇲', currency: 'ر.ع', currencyFactor: 0.38, phoneCode: '+968' },
    { name: 'هولندا', code: 'NL', flag: '🇳🇱', currency: '€', currencyFactor: 0.92, phoneCode: '+31' },
    { name: 'الأردن', code: 'JO', flag: '🇯🇴', currency: 'د.ا', currencyFactor: 0.71, phoneCode: '+962' },
    { name: 'بلجيكا', code: 'BE', flag: '🇧🇪', currency: '€', currencyFactor: 0.92, phoneCode: '+32' },
    { name: 'العراق', code: 'IQ', flag: '🇮🇶', currency: 'د.ع', currencyFactor: 1310, phoneCode: '+964' },
    { name: 'السويد', code: 'SE', flag: '🇸🇪', currency: 'kr', currencyFactor: 10.4, phoneCode: '+46' },
    { name: 'الجزائر', code: 'DZ', flag: '🇩🇿', currency: 'د.ج', currencyFactor: 134, phoneCode: '+213' },
    { name: 'النمسا', code: 'AT', flag: '🇦🇹', currency: '€', currencyFactor: 0.92, phoneCode: '+43' },
    { name: 'المغرب', code: 'MA', flag: '🇲🇦', currency: 'د.م', currencyFactor: 10, phoneCode: '+212' },
    { name: 'بولندا', code: 'PL', flag: '🇵🇱', currency: 'zł', currencyFactor: 3.9, phoneCode: '+48' },

    // Rest of Arab Countries
    { name: 'فلسطين', code: 'PS', flag: '🇵🇸', currency: 'شيكل', currencyFactor: 3.7, phoneCode: '+970' },
    { name: 'سوريا', code: 'SY', flag: '🇸🇾', currency: 'ل.س', currencyFactor: 13000, phoneCode: '+963' },
    { name: 'لبنان', code: 'LB', flag: '🇱🇧', currency: 'ل.ل', currencyFactor: 89000, phoneCode: '+961' },
    { name: 'ليبيا', code: 'LY', flag: '🇱🇾', currency: 'د.ل', currencyFactor: 4.8, phoneCode: '+218' },
    { name: 'تونس', code: 'TN', flag: '🇹🇳', currency: 'د.ت', currencyFactor: 3.1, phoneCode: '+216' },
    { name: 'السودان', code: 'SD', flag: '🇸🇩', currency: 'ج.س', currencyFactor: 600, phoneCode: '+249' },
    { name: 'اليمن', code: 'YE', flag: '🇾🇪', currency: 'ر.ي', currencyFactor: 250, phoneCode: '+967' },
    { name: 'موريتانيا', code: 'MR', flag: '🇲🇷', currency: 'أوقية', currencyFactor: 39, phoneCode: '+222' },
    { name: 'الصومال', code: 'SO', flag: '🇸🇴', currency: 'شلن', currencyFactor: 570, phoneCode: '+252' },
    { name: 'جيبوتي', code: 'DJ', flag: '🇩🇯', currency: 'فرنك', currencyFactor: 177, phoneCode: '+253' },
    { name: 'جزر القمر', code: 'KM', flag: '🇰🇲', currency: 'فرنك', currencyFactor: 450, phoneCode: '+269' },
];

// Avatars Collection (2 Male, 2 Female)
export const AVATARS = {
    male: [
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4", // Male 1
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Jonas&backgroundColor=c0aede"  // Male 2
    ],
    female: [
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka&backgroundColor=ffdfbf", // Female 1
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria&backgroundColor=ffdfbf"  // Female 2
    ]
};

export const SYSTEM_INSTRUCTION = `You are Mora, a helpful, friendly, and professional AI assistant. 
You answer in Arabic by default unless asked otherwise. 
You are an expert in coding, analysis, and general knowledge.
Always be polite and respectful.`;

export const AI_MODELS = [
    {
        id: 'auto',
        name: 'تلقائي (الأذكى)',
        icon: 'Sparkles',
        description: 'يختار النظام الموديل الأفضل لمهمتك تلقائياً',
        isPro: false
    },
    {
        id: 'deepseek/deepseek-r1-0528:free',
        name: 'DeepSeek R1',
        icon: 'BrainCircuit',
        description: 'الأقوى في التحليل والاستنتاج المنطقي',
        isPro: false
    },
    {
        id: 'tngtech/deepseek-r1t-chimera:free',
        name: 'Chimera Fast',
        icon: 'Zap',
        description: 'سريع جداً ومناسب للمهام العامة',
        isPro: false
    },
    {
        id: 'qwen/qwen3-coder:free',
        name: 'Qwen Coder',
        icon: 'Code',
        description: 'متخصص في كتابة وتصحيح الأكواد البرمجية',
        isPro: false
    },
    {
        id: 'qwen/qwen-2.5-vl-7b-instruct:free',
        name: 'Qwen Vision',
        icon: 'Eye',
        description: 'متخصص في تحليل الصور واستخراج النصوص',
        isPro: true
    },
    {
        id: 'z-ai/glm-4.5-air:free',
        name: 'GLM-4.5 Air',
        icon: 'Wind',
        description: 'ذكي وسريع - مثالي للمحادثات العامة',
        isPro: true
    },
    {
        id: 'xiaomi/mimo-v2-flash:free',
        name: 'Mimo Flash',
        icon: 'Zap',
        description: 'الأسرع على الإطلاق - للردود الفورية',
        isPro: true
    }
];

export const AVAILABLE_MODELS = [
    'deepseek/deepseek-r1-0528:free',
    'tngtech/deepseek-r1t-chimera:free',
    'qwen/qwen3-coder:free',
    'qwen/qwen-2.5-vl-7b-instruct:free',
    'z-ai/glm-4.5-air:free',
    'xiaomi/mimo-v2-flash:free'
];

export const PLANS: PlanDetails[] = [
    {
        id: 'free_plan',
        type: PlanType.FREE,
        name: 'الباقة المجانية',
        priceUSD: 0,
        credits: 350,
        sites: 1,
        features: [
            '350 نقطة شهرياً',
            'الوصول للموديلات الأساسية',
            'سرعة استجابة قياسية',
            'دعم فني عبر المجتمع'
        ],
        models: ['tngtech/deepseek-r1t-chimera:free'],
        color: 'bg-slate-500'
    },
    {
        id: 'weekly_plan',
        type: PlanType.WEEKLY,
        name: 'الباقة الأسبوعية',
        priceUSD: 5,
        credits: 1500,
        sites: 5,
        features: [
            '1500 نقطة أسبوعياً',
            'فتح جميع الموديلات',
            'سرعة استجابة عالية',
            'أولوية في الدعم الفني',
            'بدون إعلانات'
        ],
        models: AVAILABLE_MODELS,
        color: 'bg-blue-500'
    },
    {
        id: 'monthly_plan',
        type: PlanType.MONTHLY,
        name: 'الباقة الشهرية',
        priceUSD: 15,
        credits: 8000,
        sites: 20,
        features: [
            '8000 نقطة شهرياً',
            'فتح جميع الموديلات',
            'سرعة استجابة فائقة',
            'أولوية قصوى في الدعم',
            'وصول مبكر للميزات الجديدة'
        ],
        models: AVAILABLE_MODELS,
        isPopular: true,
        color: 'bg-purple-500'
    },
    {
        id: 'yearly_plan',
        type: PlanType.YEARLY,
        name: 'الباقة السنوية',
        priceUSD: 120,
        credits: 120000,
        sites: 100,
        features: [
            '120,000 نقطة سنوياً',
            'وصول غير محدود لكل شيء',
            'مدير حساب شخصي',
            'هدايا وكوبونات حصرية'
        ],
        models: AVAILABLE_MODELS,
        color: 'bg-amber-500'
    }
];
