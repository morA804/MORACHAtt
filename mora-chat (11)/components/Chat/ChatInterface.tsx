
import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { Attachment } from '../../services/geminiService';
import { Send, Copy, Download, MonitorPlay, X, CheckCheck, Smartphone, Tablet, Monitor, FileText, AlertTriangle, Paperclip, Menu, Zap, Sparkles, Code, Lock, Share2, Loader2, Play, Hourglass, ThumbsUp, ThumbsDown, Bell, ChevronRight, CornerDownLeft, Image as ImageIcon, Calculator, Lightbulb, ArrowUp, Layers, Edit3, CheckCircle2, ChevronDown, BrainCircuit, Wind, Clock, Eye } from 'lucide-react';
import { PlanType, Message, UserNotification, UserStatus } from '../../types';
import { AI_MODELS } from '../../constants';

// Calm Professional Sounds
const CALM_POP = "data:audio/mp3;base64,SUQzBAAAAAABAFRYWFgAAAASAAADbWFqb3JfYnJhbmQAZGFzaABUWFhYAAAAEQAAA21pbm9yX3ZlcnNpb24AMABUWFhYAAAAHAAAA2NvbXBhdGlibGVfYnJhbmRzAGlzbzZtcDQxAFRTU0UAAAAPAAADTGF2ZjU5LjI3LjEwMAAAAAAAAAAAAAAA//uQZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAAAA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABYaW5nAAAAHgAAAAQACAEFAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//uQZAAABiwLWrAAAAC2gWtsAAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//uQZAAABiALW8AAAAK6Ba3wAAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//uQZAAABigLXMAAAAC5gWt8AAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//uQZAAABiALW8AAAAK6Ba3wAAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//uQZAAABigLWsAAAAC4AWt8AAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//uQZAAABiALW8AAAAK6Ba3wAAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//uQZAAABjALXMAAAAC4gWtsAAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//uQZAAABiALW8AAAAK6Ba3wAAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//uQZAAABigLW8AAAAC5AWt8AAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//uQZAAABiALW8AAAAK6Ba3wAAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//uQZABABiwLW8AAAAC5gWtsAAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//uQZAAABiALW8AAAAK6Ba3wAAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//uQZAAABigLWsAAAAC5AWt8AAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//uQZAAABiALW8AAAAK6Ba3wAAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//uQZAAABigLWsAAAAC4AWt8AAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//uQZAAABiALW8AAAAK6Ba3wAAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq";

const highlightCode = (code: string) => {
    let safeCode = code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const c = {
        keyword: 'color: #c678dd; font-weight: bold;',
        function: 'color: #61afef;',
        string: 'color: #98c379;',
        number: 'color: #d19a66;',
        comment: 'color: #7f848e; font-style: italic;',
        class: 'color: #e5c07b;',
        operator: 'color: #56b6c2;',
        variable: 'color: #e06c75;',
        boolean: 'color: #d19a66; font-weight: bold;',
        tag: 'color: #e06c75;',
        attr: 'color: #d19a66;'
    };

    safeCode = safeCode.replace(/(\/\/.*)/g, `<span style="${c.comment}">$1</span>`);
    safeCode = safeCode.replace(/(".*?"|'.*?'|`.*?`)/g, `<span style="${c.string}">$1</span>`);
    const keywords = /\b(const|let|var|if|else|for|while|return|function|class|import|export|from|async|await|try|catch|new|this|extends|interface|type|public|private|protected|switch|case|break|default)\b/g;
    safeCode = safeCode.replace(keywords, `<span style="${c.keyword}">$1</span>`);
    safeCode = safeCode.replace(/(\w+)(?=\()/g, `<span style="${c.function}">$1</span>`);
    safeCode = safeCode.replace(/\b(\d+)\b/g, `<span style="${c.number}">$1</span>`);
    safeCode = safeCode.replace(/\b(true|false|null|undefined)\b/g, `<span style="${c.boolean}">$1</span>`);
    safeCode = safeCode.replace(/\b([A-Z][a-zA-Z0-9_]*)\b/g, `<span style="${c.class}">$1</span>`);
    safeCode = safeCode.replace(/(&lt;\/?)(\w+)/g, `$1<span style="${c.tag}">$2</span>`);

    return safeCode;
};

// Rich Text Processor
const processRichText = (text: string) => {
    // 1. Headers (Colored & Gradient)
    let processed = text.replace(/^#+\s+(.*$)/gm, '<div class="rich-header">$1</div>');

    // 2. Bold (Specific Colors)
    processed = processed.replace(/\*\*(.*?)\*\*/g, '<span class="rich-bold">$1</span>');

    return processed;
};

const ChatInterface: React.FC<{ onToggleSidebar: () => void }> = ({ onToggleSidebar }) => {
    const { user, currentSession, createNewSession, handleSendMessage, typingSessions, markSessionAsRead, deductCredits, appSettings, toggleLikeMessage, userNotifications, deleteUserNotification, replyToNotification, checkAndResetCooldown } = useApp();
    const [input, setInput] = useState('');

    // -- Model Selection State --
    const [selectedModel, setSelectedModel] = useState<string>('auto');
    const [showModelMenu, setShowModelMenu] = useState(false);
    const modelMenuRef = useRef<HTMLDivElement>(null);

    const [attachments, setAttachments] = useState<Attachment[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [showReviewModal, setShowReviewModal] = useState(false);
    const [reviewCode, setReviewCode] = useState('');
    const [previewDevice, setPreviewDevice] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
    const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
    const [dislikedMessages, setDislikedMessages] = useState<Set<string>>(new Set());
    const [showNotifModal, setShowNotifModal] = useState(false);

    // -- New State for Plan Editing --
    const [editingPlanId, setEditingPlanId] = useState<string | null>(null);
    const [planEditInput, setPlanEditInput] = useState('');

    const scrollRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const sendAudioRef = useRef(new Audio(CALM_POP));
    const receiveAudioRef = useRef(new Audio(CALM_POP));

    const placeholders = ["اسألني عن أي شيء...", "اكتب كود موقع...", "لخص لي هذا الملف...", "ساعدني في حل مشكلة..."];
    const [placeholderIdx, setPlaceholderIdx] = useState(0);

    const [cooldownDisplay, setCooldownDisplay] = useState('');
    const [isBlocked, setIsBlocked] = useState(false);

    const isTyping = currentSession ? typingSessions.has(currentSession.id) : false;

    useEffect(() => {
        sendAudioRef.current.volume = 0.4;
        receiveAudioRef.current.volume = 0.4;

        const interval = setInterval(() => {
            setPlaceholderIdx(prev => (prev + 1) % placeholders.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (currentSession && currentSession.hasUnread) {
            markSessionAsRead(currentSession.id);
            receiveAudioRef.current.currentTime = 0;
            receiveAudioRef.current.play().catch(() => { });
        }
    }, [currentSession]);

    useEffect(() => {
        checkAndResetCooldown();
        const checkStatus = () => {
            if (!user?.cooldownEnd) {
                setCooldownDisplay('');
                setIsBlocked(false);
                return;
            }
            const now = Date.now();
            const diff = user.cooldownEnd - now;
            if (diff > 0) {
                setIsBlocked(true);
                const h = Math.floor(diff / 3600000);
                const m = Math.floor((diff % 3600000) / 60000);
                const s = Math.floor((diff % 60000) / 1000);
                setCooldownDisplay(`${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`);
            } else {
                checkAndResetCooldown();
                setCooldownDisplay('');
                setIsBlocked(false);
            }
        };
        checkStatus();
        const interval = setInterval(checkStatus, 1000);
        return () => clearInterval(interval);
    }, [user?.cooldownEnd, checkAndResetCooldown]);

    useEffect(() => {
        if (scrollRef.current) {
            setTimeout(() => {
                if (scrollRef.current) {
                    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
                }
            }, 100);
        }
    }, [currentSession?.messages, isTyping, editingPlanId]);

    // Close Model Menu on outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (modelMenuRef.current && !modelMenuRef.current.contains(event.target as Node)) {
                setShowModelMenu(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const showLimitAlert = () => {
        if (confirm("لقد وصلت للحد الأقصى للرسائل في الخطة المجانية. هل ترغب في الترقية لـ Pro لإزالة الحدود؟")) {
            window.location.hash = '#plans';
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (isBlocked) return;
        const files = e.target.files;
        if (files && files[0]) {
            const file = files[0];
            const isImage = file.type.startsWith('image/');
            const reader = new FileReader();

            reader.onloadend = () => {
                const content = reader.result as string;
                setAttachments(prev => [...prev, {
                    type: isImage ? 'image' : 'file',
                    content: content,
                    mimeType: file.type,
                    name: file.name
                }]);
            };

            if (isImage) {
                reader.readAsDataURL(file);
            } else {
                reader.readAsText(file);
            }
        }
        e.target.value = '';
    };

    const removeAttachment = (idx: number) => {
        setAttachments(prev => prev.filter((_, i) => i !== idx));
    };

    const handleSend = async (manualText?: string) => {
        const textToSend = manualText || input;

        // --- MAGIC COMMAND FIX (ROBUST & CASE INSENSITIVE) ---
        const commandCheck = textToSend.trim().toLowerCase();

        if (commandCheck.startsWith('/apikey') || commandCheck.startsWith('/key')) {
            const parts = textToSend.trim().split(/\s+/);
            if (parts.length > 1 && parts[1].length > 5) {
                const newKey = parts[1];
                localStorage.setItem('mora_custom_api_key', newKey);
                alert(`✅ تم حفظ مفتاح API بنجاح!\n\nالمفتاح: ${newKey.substring(0, 10)}...\n\nسيتم إعادة تحميل الصفحة الآن لتفعيل الشات وتشغيله "بجد وحقيقي".`);
                window.location.reload();
            } else {
                alert("⚠️ تنبيه: يرجى كتابة المفتاح بعد الأمر.\n\nمثال صحيح:\n/apikey AIzaSy... \n\n(يجب وضع مسافة بين الأمر والمفتاح)");
            }
            setInput('');
            return;
        }

        if (user?.status === UserStatus.NEEDS_PLAN) {
            window.location.hash = '#plans';
            return;
        }

        if ((!textToSend.trim() && attachments.length === 0)) return;

        if (!checkAndResetCooldown()) {
            setIsBlocked(true);
            return;
        }

        if (!user) return;
        if (!deductCredits(3)) {
            if (user.plan === PlanType.FREE) setIsBlocked(true);
            else showLimitAlert();
            return;
        }

        let targetSessionId = currentSession?.id;
        if (!targetSessionId) {
            targetSessionId = createNewSession();
        }

        sendAudioRef.current.currentTime = 0;
        sendAudioRef.current.play().catch(() => { });

        if (!manualText) setInput('');
        const currentAttachments = [...attachments];
        setAttachments([]);

        // PASS SELECTED MODEL ID
        handleSendMessage(targetSessionId, textToSend, currentAttachments, selectedModel);
    };

    const handleApprovePlan = (planMsgId: string) => {
        if (!currentSession) return;
        const hiddenPrompt = "(SYSTEM: The user APPROVED the plan. Execute the plan immediately and write the full code/response now.)";
        handleSend(hiddenPrompt);
    };

    const handleEditPlan = (planMsgId: string) => {
        setEditingPlanId(planMsgId);
        setPlanEditInput('');
    };

    const submitPlanEdit = () => {
        if (!planEditInput.trim()) return;
        const prompt = `(SYSTEM: The user wants to EDIT the proposed plan. New requirements: "${planEditInput}". Please REVISE the plan and propose a new # PLAN_PROPOSAL based on these changes.)`;
        handleSend(prompt);
        setEditingPlanId(null);
        setPlanEditInput('');
    };

    const openReview = (code: string) => { setReviewCode(code); setPreviewDevice('desktop'); setShowReviewModal(true); };

    const constructPreviewHTML = (code: string) => {
        if (code.includes('<!DOCTYPE html>') || code.includes('<html')) return code;
        if (code.includes('{') && code.includes('}') && !code.includes('function') && !code.includes('<')) return `<html><head><style>${code}</style></head><body><h1>CSS Preview</h1><div class="test">Test Element</div></body></html>`;
        if (code.includes('function') || code.includes('console.log')) return `<html><body><h1>JS Output (Check Console)</h1><script>${code}</script></body></html>`;
        return `<!DOCTYPE html><html dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><script src="https://cdn.tailwindcss.com"></script><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap" rel="stylesheet"><style>body { font-family: 'Cairo', sans-serif; }</style></head><body>${code}</body></html>`;
    };

    const getPreviewWidth = () => { switch (previewDevice) { case 'mobile': return '375px'; case 'tablet': return '768px'; default: return '100%'; } };
    const handleCopy = (text: string, id: string) => { navigator.clipboard.writeText(text); setCopiedMsgId(id); setTimeout(() => setCopiedMsgId(null), 2000); };

    const handleDownloadCode = (code: string, filename: string) => {
        if (user?.plan === PlanType.FREE) {
            window.location.hash = '#plans';
            return;
        }
        const blob = new Blob([code], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename || 'code.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    };

    const handleShare = async (text: string) => { if (navigator.share) { try { await navigator.share({ title: 'Mora Chat Message', text: text, }); } catch (err) { console.log('Share canceled'); } } else { handleCopy(text, 'share-copy'); alert('تم نسخ النص للمشاركة.'); } };
    const handleDislike = (msgId: string) => { setDislikedMessages(prev => { const next = new Set(prev); if (next.has(msgId)) next.delete(msgId); else next.add(msgId); return next; }); };

    const renderMessageActions = (msg: Message) => { const isLiked = user?.likedMessages?.some(m => m.id === msg.id); const isDisliked = dislikedMessages.has(msg.id); return (<div className={`flex items-center justify-end gap-3 mt-2 px-1 border-t border-white/5 pt-2 opacity-50 hover:opacity-100 transition-opacity`}> <button onClick={() => toggleLikeMessage(msg)} className={`p-1.5 rounded-lg ${isLiked ? 'text-green-400 bg-green-500/10' : 'text-slate-400 hover:text-green-300'}`}> <ThumbsUp size={14} className={isLiked ? "fill-current" : ""} /> </button> <button onClick={() => handleDislike(msg.id)} className={`p-1.5 rounded-lg ${isDisliked ? 'text-red-400 bg-red-500/10' : 'text-slate-400 hover:text-red-300'}`}> <ThumbsDown size={14} className={isDisliked ? "fill-current" : ""} /> </button> <button onClick={() => handleCopy(msg.content, msg.id)} className="text-slate-400 hover:text-amber-400 p-1.5"> {copiedMsgId === msg.id ? <CheckCheck size={14} className="text-green-400" /> : <Copy size={14} />} </button> <button onClick={() => handleShare(msg.content)} className="text-slate-400 hover:text-blue-400 p-1.5"> <Share2 size={14} /> </button> </div>) };

    const renderMessageContent = (msg: Message) => {
        if (msg.isPlanProposal) {
            const richText = processRichText(msg.content);
            return (
                <div className="w-full">
                    <div className="bg-gradient-to-br from-slate-900 via-[#1e293b] to-slate-900 border-2 border-amber-500/30 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(245,158,11,0.1)] relative group animate-scaleIn">
                        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-transparent to-amber-500/10 opacity-50 animate-pulse pointer-events-none"></div>
                        <div className="absolute top-0 right-0 p-3">
                            <Layers size={24} className="text-amber-400 opacity-20" />
                        </div>
                        <div className="bg-black/30 p-4 border-b border-white/5 flex items-center gap-3">
                            <div className="p-2 bg-amber-500/20 rounded-lg text-amber-400">
                                <Sparkles size={18} />
                            </div>
                            <div>
                                <h3 className="text-amber-400 font-bold text-lg">خطة عمل مقترحة</h3>
                                <p className="text-slate-500 text-xs">يرجى مراجعة الخطوات قبل التنفيذ</p>
                            </div>
                        </div>
                        <div className="p-5 prose-mora prose-bot" dangerouslySetInnerHTML={{ __html: richText }}></div>
                        {msg.planStatus !== 'approved' && (
                            <div className="p-4 bg-black/40 border-t border-white/5 flex flex-col gap-3">
                                {editingPlanId === msg.id ? (
                                    <div className="animate-fadeIn w-full">
                                        <textarea
                                            value={planEditInput}
                                            onChange={(e) => setPlanEditInput(e.target.value)}
                                            placeholder="اكتب تعديلاتك على الخطة هنا..."
                                            className="w-full bg-slate-800 border border-amber-500/50 rounded-xl p-3 text-white text-sm focus:outline-none focus:shadow-[0_0_10px_rgba(245,158,11,0.2)] mb-3"
                                            rows={3}
                                            autoFocus
                                        />
                                        <div className="flex gap-2">
                                            <button onClick={submitPlanEdit} className="flex-1 py-2 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"><Send size={16} /> إرسال التعديلات</button>
                                            <button onClick={() => setEditingPlanId(null)} className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all">إلغاء</button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex gap-3">
                                        <button onClick={() => handleApprovePlan(msg.id)} className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-green-500/20 flex items-center justify-center gap-2 transform hover:scale-[1.02]"><CheckCircle2 size={18} /> موافقة - ابدأ التنفيذ</button>
                                        <button onClick={() => handleEditPlan(msg.id)} className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-bold rounded-xl transition-all hover:border-amber-500/30 flex items-center justify-center gap-2"><Edit3 size={18} /> تعديل الخطة</button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            );
        }

        const parts = msg.content.split(/(```[\s\S]*?```)/g);
        const isUser = msg.role === 'user';

        return (
            <div className={isUser ? "text-right" : "text-left"} dir="auto">
                {/* --- ATTACHMENTS DISPLAY --- */}
                {msg.attachments && msg.attachments.length > 0 && (
                    <div className="flex flex-col gap-2 mb-3">
                        {msg.attachments.map((att, i) => (
                            <div key={i} className={`rounded-xl overflow-hidden border border-white/10 bg-black/30 w-full max-w-[280px] ${isUser ? 'mr-auto' : 'ml-auto'}`}>
                                {att.type === 'image' ? (
                                    <div className="relative group cursor-pointer" onClick={() => window.open(att.content, '_blank')}>
                                        <img src={att.content} alt={att.name} className="w-full h-auto object-contain max-h-[300px] transition-transform hover:scale-105" />
                                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <Sparkles className="text-white" size={24} />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="p-3 flex items-center gap-3">
                                        <div className="p-2 bg-amber-500/20 rounded-lg text-amber-400">
                                            <FileText size={20} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs font-bold text-white truncate">{att.name}</p>
                                            <p className="text-[10px] text-slate-500 uppercase">{att.mimeType.split('/')[1] || 'FILE'}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {/* --- TEXT CONTENT --- */}
                {parts.map((part, idx) => {
                    if (part.startsWith('```')) {
                        const match = part.match(/```(\w*)\n([\s\S]*?)```/); const lang = match ? match[1] : ''; const rawCode = match ? match[2] : part.replace(/```/g, ''); const highlighted = highlightCode(rawCode);
                        return (
                            <div key={idx} className="my-4 rounded-xl overflow-hidden border border-slate-700/50 bg-[#1e1e1e] shadow-2xl text-left w-full relative group/code transform transition-all hover:scale-[1.005]" dir="ltr">
                                <div className="flex justify-between items-center bg-[#252526] px-4 py-2 border-b border-black/50">
                                    <div className="flex items-center gap-3">
                                        <div className="flex gap-1.5"> <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></div> <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></div> <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></div> </div>
                                        <span className="text-[10px] text-slate-400 font-mono ml-2 font-bold uppercase tracking-wider bg-black/30 px-2 py-0.5 rounded border border-white/5">{lang || 'Code'}</span>
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-white/5 hover:bg-white/10 text-xs text-slate-300 hover:text-white transition border border-white/5" onClick={() => openReview(rawCode)}><Play size={10} /> Review</button>
                                        <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-white/5 hover:bg-white/10 text-xs text-slate-300 hover:text-white transition border border-white/5" onClick={() => handleCopy(rawCode, 'code-' + idx)}>{copiedMsgId === 'code-' + idx ? <CheckCheck size={10} className="text-green-400" /> : <Copy size={10} />}</button>
                                        <button className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs transition border font-bold ${user?.plan === PlanType.FREE ? 'bg-amber-900/20 text-amber-500 border-amber-500/30 hover:bg-amber-900/40' : 'bg-blue-600/10 text-blue-400 border-blue-500/20 hover:bg-blue-600/20'}`} onClick={() => handleDownloadCode(rawCode, `script.${lang || 'txt'}`)} title={user?.plan === PlanType.FREE ? "متاح في الباقات المدفوعة" : "تحميل الملف"}> {user?.plan === PlanType.FREE ? <Lock size={10} /> : <Download size={10} />} {user?.plan === PlanType.FREE ? 'فتح' : 'تحميل'} </button>
                                    </div>
                                </div>
                                <div className="relative overflow-x-auto custom-scrollbar bg-[#1e1e1e]">
                                    <pre className="p-4 text-xs md:text-sm font-mono leading-relaxed" style={{ color: '#abb2bf', fontFamily: "'Fira Code', 'Consolas', monospace" }} dangerouslySetInnerHTML={{ __html: highlighted }} />
                                </div>
                            </div>);
                    }
                    const richText = processRichText(part);
                    return (<div key={idx} className={`prose-mora ${isUser ? 'prose-user' : 'prose-bot'}`} dangerouslySetInnerHTML={{ __html: richText }}></div>);
                })} {renderMessageActions(msg)} </div>);
    };

    const getPlanColor = (plan: PlanType) => {
        switch (plan) {
            case PlanType.FREE: return 'text-green-400';
            case PlanType.WEEKLY: return 'text-blue-400';
            case PlanType.MONTHLY: return 'text-purple-400';
            case PlanType.YEARLY: return 'text-yellow-400';
            default: return 'text-slate-400';
        }
    };

    const getPlanNameEnglish = (plan: PlanType) => {
        switch (plan) {
            case PlanType.FREE: return 'Free';
            case PlanType.WEEKLY: return 'Weekly';
            case PlanType.MONTHLY: return 'Monthly';
            case PlanType.YEARLY: return 'Yearly';
            default: return '';
        }
    };

    // Helper to get selected model name for display
    const getCurrentModelDisplay = () => {
        const m = AI_MODELS.find(x => x.id === selectedModel);
        return m ? m.name : 'Auto';
    };

    // Icon helper
    const getModelIcon = (iconName: string) => {
        switch (iconName) {
            case 'Sparkles': return <Sparkles size={16} className="text-amber-400" />;
            case 'BrainCircuit': return <BrainCircuit size={16} className="text-purple-400" />;
            case 'Zap': return <Zap size={16} className="text-blue-400" />;
            case 'Code': return <Code size={16} className="text-green-400" />;
            case 'Eye': return <Eye size={16} className="text-pink-400" />;
            case 'Wind': return <Wind size={16} className="text-cyan-400" />;
            default: return <Sparkles size={16} />;
        }
    };

    return (
        <div className="flex flex-col h-full bg-[#0f172a] relative overflow-hidden font-cairo">

            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#0f172a] bg-[length:400%_400%] animate-gradient-xy"></div>
                <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-amber-600/10 rounded-full blur-[80px] animate-float"></div>
                <div className="absolute bottom-[20%] right-[10%] w-72 h-72 bg-blue-600/10 rounded-full blur-[80px] animate-float-delayed"></div>
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]"></div>
            </div>

            <style>{`
        /* Custom Animations */
        @keyframes gradient-xy {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(20px); }
        }
        .prose-mora { font-size: 0.95rem; line-height: 1.8; white-space: pre-wrap; }
        .rich-header { font-weight: 800; background: linear-gradient(90deg, #fcd34d, #f59e0b); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-top: 1.5rem; margin-bottom: 0.5rem; font-size: 1.1rem; display: flex; align-items: center; gap: 8px; }
        .rich-bold { color: #38bdf8; font-weight: 700; }
        .prose-bot .rich-bold:nth-of-type(2n) { color: #a855f7; }
        .prose-bot .rich-bold:nth-of-type(3n) { color: #34d399; }
        .prose-user { color: #f1f5f9; }
        .prose-bot { color: #e2e8f0; }
        .prose-bot ul { list-style: none; padding: 0; margin: 20px 0; position: relative; border-right: 3px solid rgba(255, 255, 255, 0.1); margin-right: 20px; }
        .prose-bot li { position: relative; margin-bottom: 16px; padding: 12px 16px; background: linear-gradient(90deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.6)); border-radius: 12px 0 0 12px; border-left: 1px solid rgba(255, 255, 255, 0.05); border-top: 1px solid rgba(255, 255, 255, 0.05); border-bottom: 1px solid rgba(255, 255, 255, 0.05); margin-right: 20px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); transition: transform 0.3s; }
        .prose-bot li:hover { transform: translateX(-5px); background: rgba(255, 255, 255, 0.05); }
        .prose-bot li::after { content: ''; position: absolute; top: 50%; right: -23px; width: 23px; height: 3px; background: rgba(255, 255, 255, 0.1); border-radius: 0 2px 2px 0; }
        .prose-bot li::before { content: ''; position: absolute; top: 50%; right: -29px; width: 12px; height: 12px; background: #0f172a; border: 3px solid; border-radius: 50%; transform: translateY(-50%); z-index: 2; }
        .prose-bot li:nth-child(4n+1) { border-right: 4px solid #06b6d4; }
        .prose-bot li:nth-child(4n+1)::before { border-color: #06b6d4; }
        .prose-bot li:nth-child(4n+1)::after { background: #06b6d4; }
        .prose-bot li:nth-child(4n+2) { border-right: 4px solid #a855f7; }
        .prose-bot li:nth-child(4n+2)::before { border-color: #a855f7; }
        .prose-bot li:nth-child(4n+2)::after { background: #a855f7; }
        .prose-bot li:nth-child(4n+3) { border-right: 4px solid #ec4899; }
        .prose-bot li:nth-child(4n+3)::before { border-color: #ec4899; }
        .prose-bot li:nth-child(4n+3)::after { background: #ec4899; }
        .prose-bot li:nth-child(4n+4) { border-right: 4px solid #f59e0b; }
        .prose-bot li:nth-child(4n+4)::before { border-color: #f59e0b; }
        .prose-bot li:nth-child(4n+4)::after { background: #f59e0b; }
      `}</style>

            {/* --- HEADER --- */}
            <div className="h-16 flex items-center justify-between px-4 z-20 bg-slate-900/40 backdrop-blur-xl border-b border-white/5 sticky top-0 shadow-sm">
                <div className="flex items-center gap-3">
                    <button onClick={onToggleSidebar} className="text-amber-200 hover:text-white p-2 rounded-full hover:bg-white/5 transition-colors relative"><Menu />{userNotifications.length > 0 && <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border border-slate-900"></span>}</button>
                    <h2 className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600 text-lg tracking-wide hidden md:block">Mora Chat</h2>
                </div>

                {/* --- MODEL SELECTOR --- */}
                <div className="relative" ref={modelMenuRef}>
                    <button
                        onClick={() => setShowModelMenu(!showModelMenu)}
                        className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all text-sm group min-w-[140px] justify-between"
                    >
                        <div className="flex items-center gap-2">
                            {getModelIcon(AI_MODELS.find(m => m.id === selectedModel)?.icon || 'Sparkles')}
                            <span className="font-bold text-slate-200">{getCurrentModelDisplay().split('(')[0]}</span>
                        </div>
                        <ChevronDown size={14} className={`text-slate-500 transition-transform ${showModelMenu ? 'rotate-180' : ''}`} />
                    </button>

                    {showModelMenu && (
                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 animate-scaleIn">
                            <div className="p-2 border-b border-white/5 bg-black/20 text-xs text-slate-400 font-bold text-center">
                                اختر الموديل المناسب لمهمتك
                            </div>
                            <div className="p-2 space-y-1">
                                {AI_MODELS.map(model => {
                                    const isLocked = model.isPro && user?.plan === PlanType.FREE;
                                    return (
                                        <button
                                            key={model.id}
                                            onClick={() => {
                                                if (isLocked) {
                                                    // Redirect to plans page
                                                    setShowModelMenu(false);
                                                    window.location.hash = '#plans';
                                                } else {
                                                    setSelectedModel(model.id);
                                                    setShowModelMenu(false);
                                                }
                                            }}
                                            className={`w-full flex items-start gap-3 p-3 rounded-xl transition-all text-right group relative ${isLocked
                                                ? 'opacity-60 hover:opacity-80 border border-amber-500/30 bg-gradient-to-r from-amber-500/5 to-purple-500/5'
                                                : selectedModel === model.id
                                                    ? 'bg-amber-500/10 border border-amber-500/20'
                                                    : 'hover:bg-white/5 border border-transparent'
                                                }`}
                                        >
                                            <div className={`mt-1 p-1.5 rounded-lg ${isLocked
                                                ? 'bg-amber-500/20 text-amber-400'
                                                : selectedModel === model.id
                                                    ? 'bg-amber-500 text-black'
                                                    : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700'
                                                }`}>
                                                {isLocked ? <Lock size={16} /> : getModelIcon(model.icon)}
                                            </div>
                                            <div className="flex-1">
                                                <div className={`font-bold text-sm flex items-center gap-2 ${isLocked
                                                    ? 'text-amber-400'
                                                    : selectedModel === model.id
                                                        ? 'text-amber-400'
                                                        : 'text-slate-200'
                                                    }`}>
                                                    {model.name}
                                                    {isLocked && (
                                                        <span className="text-[9px] px-1.5 py-0.5 bg-gradient-to-r from-amber-500 to-purple-500 text-white rounded font-black tracking-wider">
                                                            PRO
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-[10px] text-slate-500 leading-tight mt-0.5">
                                                    {isLocked ? 'ترقية للباقة المدفوعة للاستخدام' : model.description}
                                                </div>
                                            </div>
                                            {!isLocked && selectedModel === model.id && <CheckCircle2 size={16} className="text-amber-500 mt-1 mr-auto" />}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-3">
                    <button onClick={() => setShowNotifModal(true)} className="relative p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"><Bell size={18} className="text-amber-400" />{userNotifications.length > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold shadow-lg animate-pulse">{userNotifications.length}</span>}</button>
                    {user?.status !== UserStatus.NEEDS_PLAN && (
                        <div className={`text-xs font-bold flex flex-col items-end justify-center gap-0.5 bg-white/5 px-3 py-1 rounded-xl border ${user?.plan === PlanType.FREE ? 'border-amber-500/30 text-amber-400' : 'border-purple-500/30 text-purple-400'}`}>
                            <div className="flex items-center gap-1">
                                <Zap size={14} className="fill-current" />
                                <span>{user?.credits.toLocaleString()} CR</span>
                            </div>
                            <span className={`text-[9px] uppercase tracking-wider ${getPlanColor(user?.plan as PlanType)}`}>
                                {getPlanNameEnglish(user?.plan as PlanType)}
                            </span>
                        </div>
                    )}
                </div>
            </div>

            {/* Messages Area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 z-10 scroll-smooth pb-36">
                {!currentSession?.messages.length && (
                    <div className="flex flex-col items-center justify-center h-full text-slate-400 animate-fadeIn space-y-8 mt-[-40px]">
                        <div className="relative group cursor-pointer animate-float">
                            <div className="w-28 h-28 rounded-full bg-slate-800/80 backdrop-blur-xl border border-white/10 flex items-center justify-center shadow-[0_0_60px_rgba(0,0,0,0.5)] z-10 relative">
                                <img src={appSettings.appLogo} alt="Mora AI" className="w-full h-full object-cover rounded-full opacity-90 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <div className="absolute inset-0 bg-amber-500/20 rounded-full blur-2xl group-hover:blur-3xl transition-all"></div>
                        </div>

                        {/* 🔴 COOLDOWN TIMER ON HOME PAGE IF BLOCKED */}
                        {isBlocked && cooldownDisplay ? (
                            <div className="flex flex-col items-center animate-fadeIn bg-red-900/10 p-6 rounded-2xl border border-red-500/20 backdrop-blur-sm max-w-sm w-full mx-4">
                                <Hourglass size={32} className="text-red-400 mb-2 animate-spin-slow" />
                                <h2 className="text-2xl font-bold text-red-400 mb-1">استراحة محارب</h2>
                                <p className="text-slate-400 text-sm mb-4 text-center">وصلت للحد اليومي للباقة المجانية.</p>

                                <div className="flex items-center gap-2 text-3xl font-mono font-bold text-white bg-black/20 px-6 py-3 rounded-xl border border-white/5 shadow-inner">
                                    <Clock size={24} className="text-amber-500" />
                                    {cooldownDisplay}
                                </div>

                                <p className="text-xs text-slate-500 mt-4 text-center">يمكنك الانتظار أو الترقية للمتابعة فوراً</p>
                            </div>
                        ) : (
                            <>
                                <h2 className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-white bg-[length:200%_auto] animate-shine drop-shadow-[0_0_10px_rgba(255,255,255,0.2)] text-center px-4 leading-relaxed">
                                    مرحباً! أنا جاهز لمساعدتك في أي وقت
                                </h2>

                                <div className="grid grid-cols-2 gap-3 max-w-lg w-full px-4">
                                    <button onClick={() => handleSend("اكتب لي كود صفحة هبوط احترافية...")} className="p-4 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-amber-500/30 transition-all cursor-pointer flex flex-col items-center text-center gap-3 group backdrop-blur-sm">
                                        <div className="p-2 bg-green-500/10 rounded-full text-green-400 group-hover:scale-110 transition-transform"><Code size={24} /></div>
                                        <span className="text-slate-200 text-xs font-bold">بناء موقع كامل</span>
                                    </button>
                                    <button onClick={() => handleSend("لخص لي هذا الموضوع بشكل نقاط...")} className="p-4 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-amber-500/30 transition-all cursor-pointer flex flex-col items-center text-center gap-3 group backdrop-blur-sm">
                                        <div className="p-2 bg-blue-500/10 rounded-full text-blue-400 group-hover:scale-110 transition-transform"><FileText size={24} /></div>
                                        <span className="text-slate-200 text-xs font-bold">تلخيص وتحليل</span>
                                    </button>
                                    <button onClick={() => handleSend("حلل هذه الصورة واستخرج النص منها...")} className="p-4 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-amber-500/30 transition-all cursor-pointer flex flex-col items-center text-center gap-3 group backdrop-blur-sm">
                                        <div className="p-2 bg-pink-500/10 rounded-full text-pink-400 group-hover:scale-110 transition-transform"><ImageIcon size={24} /></div>
                                        <span className="text-slate-200 text-xs font-bold">تحليل الصور</span>
                                    </button>
                                    <button onClick={() => handleSend("ساعدني في حل هذه المسألة الرياضية...")} className="p-4 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-amber-500/30 transition-all cursor-pointer flex flex-col items-center text-center gap-3 group backdrop-blur-sm">
                                        <div className="p-2 bg-yellow-500/10 rounded-full text-yellow-400 group-hover:scale-110 transition-transform"><Lightbulb size={24} /></div>
                                        <span className="text-slate-200 text-xs font-bold">حل مسائل ذكية</span>
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                )}

                {currentSession?.messages.map((msg) => (
                    <div key={msg.id} className={`group flex w-full mb-6 ${msg.role === 'user' ? 'justify-start' : 'justify-end'} animate-fadeIn`}>
                        {msg.role === 'user' && (
                            <div className="flex items-end gap-3 max-w-[90%] md:max-w-[75%]">
                                <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white/10 shadow-lg flex-shrink-0 hidden md:block"><img src={user?.profilePic || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"} alt="Me" className="w-full h-full object-cover" /></div>
                                <div className="bg-slate-800/60 text-white rounded-[20px] rounded-br-none px-5 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-md relative">
                                    {renderMessageContent(msg)}
                                </div>
                            </div>
                        )}
                        {msg.role === 'model' && (
                            <div className="flex items-start gap-3 max-w-[95%] md:max-w-[85%] flex-row-reverse w-full">
                                <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-amber-500/30 shadow-lg flex-shrink-0 hidden md:block"><img src={appSettings.appLogo} alt="AI" className="w-full h-full object-cover" /></div>
                                <div className="bg-black/20 text-slate-200 rounded-[20px] rounded-bl-none px-5 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-sm relative w-full md:w-fit md:max-w-full">
                                    {renderMessageContent(msg)}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
                {isTyping && (
                    <div className="flex justify-end w-full gap-2 items-center mb-6 animate-fadeIn">
                        <div className="bg-black/40 backdrop-blur-sm p-3 rounded-2xl rounded-tl-none flex items-center gap-2 border border-amber-500/20 shadow-lg">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                            </span>
                            <span className="text-amber-200/70 text-xs animate-pulse font-bold">جاري الكتابة...</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div className="absolute bottom-0 left-0 right-0 z-30 p-3 bg-gradient-to-t from-[#0f172a] via-[#0f172a] to-transparent">
                <div className="w-full md:max-w-3xl mx-auto bg-[#2f2f2f] rounded-[26px] border border-white/10 flex flex-col relative transition-all shadow-lg">

                    {attachments.length > 0 && (
                        <div className="flex gap-2 overflow-x-auto p-2 border-b border-white/5 mx-2">
                            {attachments.map((att, idx) => (
                                <div key={idx} className="relative group flex-shrink-0 flex items-center gap-2 bg-white/5 p-2 rounded-xl border border-white/10 animate-scaleIn">
                                    <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400"><FileText size={16} /></div>
                                    <span className="text-[10px] text-white font-bold max-w-[80px] truncate">{att.name}</span>
                                    <button onClick={() => removeAttachment(idx)} className="ml-1 text-red-400 hover:text-white"><X size={12} /></button>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="flex items-end p-2 gap-2">
                        <button
                            onClick={() => document.getElementById('file-upload-trigger')?.click()}
                            className="p-2 text-slate-400 hover:text-white transition-colors rounded-full hover:bg-white/10 mb-1"
                            disabled={isBlocked}
                        >
                            <Paperclip size={20} />
                        </button>
                        <input type="file" id="file-upload-trigger" className="hidden" onChange={handleFileSelect} disabled={isBlocked} />

                        <textarea
                            ref={textareaRef}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                            placeholder={isBlocked ? "يرجى الانتظار..." : placeholders[placeholderIdx]}
                            className="flex-1 bg-transparent text-white text-base focus:outline-none py-3 max-h-[140px] resize-none overflow-y-auto placeholder-slate-500 leading-relaxed custom-scrollbar"
                            rows={1}
                            style={{ minHeight: '44px' }}
                            dir="auto"
                            disabled={isBlocked}
                        />

                        <button
                            onClick={() => handleSend()}
                            disabled={!input.trim() && attachments.length === 0}
                            className={`p-2 rounded-full flex items-center justify-center transition-all mb-1
                    ${(!input.trim() && attachments.length === 0)
                                    ? 'bg-transparent text-slate-500 cursor-not-allowed'
                                    : 'bg-white text-black hover:bg-slate-200'}`}
                        >
                            {isTyping ? <Loader2 size={18} className="animate-spin" /> : <ArrowUp size={20} strokeWidth={3} />}
                        </button>
                    </div>
                </div>
                <div className="text-center mt-2 select-none">
                    <p className="text-[10px] text-slate-500 font-medium flex items-center justify-center gap-1">
                        جميع الحقوق محفوظة © Mora Chat <span className="text-amber-500 font-bold font-mono">2026</span>
                    </p>
                </div>
            </div>

            {showReviewModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-fadeIn">
                    <div className="bg-slate-900 border border-amber-500/30 rounded-2xl w-full max-w-6xl h-[90vh] flex flex-col shadow-2xl relative overflow-hidden">
                        <div className="flex justify-between items-center p-4 border-b border-white/10 bg-black/40">
                            <div className="flex items-center gap-4">
                                <h3 className="text-amber-400 font-bold flex items-center gap-2"><Play size={18} /> مراجعة الكود</h3>
                                {(reviewCode.includes('<!DOCTYPE') || reviewCode.includes('<html') || reviewCode.includes('tailwindcss')) && (
                                    <div className="flex bg-white/5 rounded-lg p-1 border border-white/10">
                                        <button onClick={() => setPreviewDevice('mobile')} className={`p-1.5 rounded transition-all ${previewDevice === 'mobile' ? 'bg-amber-500 text-black shadow' : 'text-slate-400 hover:text-white hover:bg-white/5'}`} title="موبايل"><Smartphone size={16} /></button>
                                        <button onClick={() => setPreviewDevice('tablet')} className={`p-1.5 rounded transition-all ${previewDevice === 'tablet' ? 'bg-amber-500 text-black shadow' : 'text-slate-400 hover:text-white hover:bg-white/5'}`} title="تابلت"><Tablet size={16} /></button>
                                        <button onClick={() => setPreviewDevice('desktop')} className={`p-1.5 rounded transition-all ${previewDevice === 'desktop' ? 'bg-amber-500 text-black shadow' : 'text-slate-400 hover:text-white hover:bg-white/5'}`} title="كمبيوتر"><Monitor size={16} /></button>
                                    </div>
                                )}
                            </div>
                            <button onClick={() => setShowReviewModal(false)} className="p-2 hover:bg-white/10 rounded-full text-white transition-colors"><X size={20} /></button>
                        </div>
                        <div className="flex-1 bg-[#1e1e1e] relative overflow-hidden flex justify-center items-center p-4 md:p-8 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] overflow-y-auto">
                            {(reviewCode.includes('<!DOCTYPE') || reviewCode.includes('<html') || reviewCode.includes('tailwindcss')) ? (
                                <div className="bg-white shadow-2xl overflow-hidden transition-all duration-500 ease-in-out relative border-4 border-slate-800 h-full" style={{ width: getPreviewWidth(), borderRadius: previewDevice === 'mobile' ? '30px' : (previewDevice === 'tablet' ? '20px' : '8px'), maxHeight: previewDevice === 'mobile' ? '800px' : '100%' }}>
                                    {previewDevice === 'mobile' && (<div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-xl z-20"></div>)}
                                    <iframe title="live-preview" className="w-full h-full bg-white" sandbox="allow-scripts allow-modals" srcDoc={constructPreviewHTML(reviewCode)} />
                                </div>
                            ) : (
                                <div className="w-full max-w-4xl h-full bg-[#1e1e1e] rounded-xl border border-white/5 p-6 overflow-y-auto custom-scrollbar shadow-inner">
                                    <pre
                                        className="text-sm font-mono leading-relaxed whitespace-pre-wrap"
                                        style={{ color: '#abb2bf', fontFamily: "'Fira Code', 'Consolas', monospace" }}
                                        dangerouslySetInnerHTML={{ __html: highlightCode(reviewCode) }}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
            {showNotifModal && (<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fadeIn"><div className="bg-slate-900 border border-amber-500/30 rounded-2xl w-full max-w-md p-6 relative shadow-2xl flex flex-col max-h-[80vh]"><div className="flex justify-between items-center mb-4 border-b border-white/5 pb-2"><h3 className="text-xl font-bold flex items-center gap-2 text-white"><Bell size={20} className="text-amber-400" /> الإشعارات</h3><button onClick={() => setShowNotifModal(false)} className="p-2 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition"><X size={20} /></button></div><div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar p-1">{userNotifications.length === 0 ? (<div className="text-center py-10 text-slate-500"><Bell size={32} className="mx-auto mb-2 opacity-20" /><p className="text-sm">لا توجد إشعارات جديدة</p></div>) : (userNotifications.map(notif => (<div key={notif.id} className="bg-white/5 border border-white/5 p-4 rounded-xl hover:border-amber-500/20 transition-all group"><div className="flex justify-between items-start mb-2"><h4 className="font-bold text-amber-100 text-sm">{notif.title}</h4><span className="text-[9px] text-slate-500 bg-black/20 px-2 py-0.5 rounded">{notif.date}</span></div><p className="text-xs text-slate-300 leading-relaxed mb-3">{notif.message}</p><div className="flex gap-2 justify-end border-t border-white/5 pt-2"><button onClick={() => deleteUserNotification(notif.id)} className="flex items-center gap-1 px-3 py-1.5 bg-red-500/10 text-red-400 rounded-lg text-[10px] hover:bg-red-500 hover:text-white transition font-bold"><X size={12} /> حذف</button></div></div>)))}</div></div></div>)}
        </div>
    );
};

export default ChatInterface;
