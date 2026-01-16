# 🚀 Deployment Guide - Vercel/Netlify

## Quick Deploy Steps

### Option 1: Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to: https://vercel.com
   - Click "New Project"
   - Import your GitHub repo
   - **Build Settings:**
     - Framework: Vite
     - Build Command: `npm run build`
     - Output Directory: `dist`
   - Click "Deploy"

3. **Done!** Your site will be live in 2-3 minutes

---

### Option 2: Netlify

1. **Build locally**
   ```bash
   npm run build
   ```

2. **Deploy**
   - Go to: https://netlify.com
   - Drag & drop the `dist` folder
   - Done!

---

## ✅ Production Checklist

- [x] API keys hardcoded (no .env needed)
- [x] Error handling improved
- [x] Build optimized
- [x] CORS handled
- [x] Supabase connected
- [x] All models working

---

## 🔧 If You See Errors:

### Black Screen:
- Clear browser cache
- Check browser console (F12)
- Rebuild: `npm run build`

### API Errors:
- Check OpenRouter API key is valid
- Check Supabase connection
- Check browser console for details

### Build Errors:
```bash
rm -rf node_modules
npm install
npm run build
```

---

## 📊 Monitor Your App:

- **Vercel Dashboard**: See logs and errors
- **Supabase Dashboard**: See database activity
- **Browser Console**: Debug issues

**Everything is ready for production!** 🎉
