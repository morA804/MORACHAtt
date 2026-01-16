
import { createClient } from '@supabase/supabase-js';

// 🔴 هام جداً: استبدل القيم التالية ببيانات مشروعك من Supabase
// تجدها في: Project Settings -> API

const SUPABASE_URL: string = 'https://buydiqrpxnuajbkygsfg.supabase.co';
const SUPABASE_ANON_KEY: string = 'sb_publishable_m7xnXIwFm_Ix0pFKvgurdQ_cCgnscCq';

// التحقق مما إذا كانت البيانات حقيقية وصحيحة
export const isSupabaseConfigured = () => {
    // Basic placeholder checks
    const isPlaceholder = SUPABASE_URL.includes('YOUR_PROJECT_ID') ||
        SUPABASE_ANON_KEY === 'YOUR_ANON_PUBLIC_KEY';

    // Safety check: Supabase keys can be JWT (starts with 'ey') or new format (starts with 'sb_publishable')
    const looksLikeSupabaseKey = SUPABASE_ANON_KEY.startsWith('ey') || SUPABASE_ANON_KEY.startsWith('sb_publishable');

    return !isPlaceholder && looksLikeSupabaseKey;
};

if (!isSupabaseConfigured()) {
    console.warn("⚠️ تنبيه: التطبيق يعمل في وضع 'Local Mode' (بيانات وهمية) لأن مفاتيح Supabase غير صحيحة أو لم يتم إعدادها.");
}

// Create client conditionally or with dummy values to prevent crashes
// We only use the client if isSupabaseConfigured() returns true in database.ts
export const supabase = createClient(
    isSupabaseConfigured() ? SUPABASE_URL : 'https://placeholder.supabase.co',
    isSupabaseConfigured() ? SUPABASE_ANON_KEY : 'placeholder',
    {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
        },
        global: {
            fetch: (url, options) => {
                return fetch(url, { ...options, signal: AbortSignal.timeout(10000) }); // 10s timeout
            }
        }
    }
);
