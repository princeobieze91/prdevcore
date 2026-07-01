# Deploy PrDevCore Tech Portfolio — Free

## 🚀 Deploy to Vercel (Frontend + API) — 100% Free

### Prerequisites
- A **GitHub account** (free at github.com)
- A **Vercel account** (free at vercel.com — login with GitHub)

### Step 1: Push to GitHub

```bash
# From the project folder
git init
git add .
git commit -m "Initial commit — PrDevCore Tech Service Provider"
git branch -M main

# Create a repo at github.com/new first, then:
git remote add origin https://github.com/YOUR_USERNAME/prdevcore-tech-portfolio.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to **[vercel.com/new](https://vercel.com/new)**
2. Click **"Import Git Repository"**
3. Select `prdevcore-tech-portfolio`
4. Vercel auto-detects Vite — **do not change settings**
5. Under **Environment Variables**, add:
   - `GEMINI_API_KEY` = your Gemini API key (optional for now)
6. Click **Deploy** — done in ~1 minute

### Your live URLs will be:
```
https://prdevcore-tech-portfolio.vercel.app   (main site)
https://prdevcore-tech-portfolio.vercel.app/api/contact   (API endpoint)
```

### Step 3: Auto-Deploy Updates
Every time you push to `main` on GitHub, Vercel auto-deploys:
```bash
git add .
git commit -m "Updated something"
git push
```

---

## 📧 Free Business Email (When You Get a Domain)

### Free: Zoho Mail (5 business emails, 5GB each)
1. Buy a domain from **Namecheap.com** or **Cloudflare.com** (~$10/year)
2. Sign up at **zoho.com/mail** → Free plan
3. Add your domain → Verify → Create mailbox
4. Update DNS MX records to Zoho's servers

### Free Alternative: Cloudflare Email Routing
If your domain DNS is on Cloudflare:
```
Dashboard → Email → Email Routing → Create address
```
Forward `prince@yourdomain.com` to your Gmail for free.

---

## 💰 Total Cost: $0/year (until you want a custom domain)

| Item | Cost |
|------|------|
| GitHub hosting | Free |
| Vercel hosting | Free |
| Vercel SSL/HTTPS | Free |
| Vercel subdomain | Free (`*.vercel.app`) |
| Custom domain | ~$10/year (optional — .xyz/.online/.tech) |
| Business email | Free (Zoho or Cloudflare routing) |

---

## 🔧 Local Development

```bash
npm install
npm run dev        # → http://localhost:3000
npm run server     # → http://localhost:3001 (Express API, if running locally)