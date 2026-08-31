# Balaji Rail & Glass — Website

Glass railings, stainless steel & iron railings, staircases, toughened glass doors, aluminium windows and ACP work.

## 🛠️ Tech Stack

- **React 18** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS** (styling)
- **shadcn/ui** (UI components)
- **Framer Motion** (animations)
- **React Router** (routing)
- **Zustand** (state management)

---

## 🚀 Quick Start (Local Development)

### Prerequisites

- **Node.js v18+** — [Install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- **npm** (comes with Node.js)

### Steps

```bash
# 1. Clone the repository (या अगर already है तो skip करें)
git clone <YOUR_GIT_URL>
cd balaji-rail-glass-full-project

# 2. Dependencies install करें
npm install

# 3. Development server start करें
npm run dev

# 4. Browser में खोलें
# http://localhost:8080
```

> Development server hot-reload support के साथ चलता है — code change करते ही browser में update दिखेगा।

---

## 📦 Production Build

```bash
# Production build बनाएं
npm run build

# Build preview locally (optional)
npm run preview
```

Build output `dist/` folder में आएगा। यही folder deploy करना है।

---

## 🌐 Deployment Options

### Option 1: Vercel (Recommended — Free)

1. [vercel.com](https://vercel.com) पर sign up करें
2. GitHub repo connect करें
3. Framework Preset: **Vite** select करें
4. Deploy button click करें
5. ✅ Done! आपकी site live है

**या CLI से:**
```bash
npm i -g vercel
vercel
```

### Option 2: Netlify (Free)

1. [netlify.com](https://netlify.com) पर sign up करें
2. "Add new site" → "Import an existing project"
3. GitHub repo connect करें
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy button click करें

**या drag & drop:**
1. `npm run build` locally run करें
2. [app.netlify.com/drop](https://app.netlify.com/drop) पर जाएं
3. `dist/` folder drag & drop करें

### Option 3: Traditional Hosting (cPanel/FTP)

```bash
# 1. Build करें
npm run build

# 2. dist/ folder के सभी files अपने hosting पर upload करें
#    (public_html या www directory में)

# 3. .htaccess file बनाएं (Apache server के लिए):
```

`.htaccess` file (`dist/` में):
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

### Option 4: GitHub Pages

```bash
# 1. Install gh-pages
npm install --save-dev gh-pages

# 2. package.json में add करें:
#    "homepage": "https://yourusername.github.io/repo-name"
#    scripts: { "deploy": "npm run build && gh-pages -d dist" }

# 3. Deploy करें
npm run deploy
```

> ⚠️ GitHub Pages के लिए `vite.config.ts` में `base: '/repo-name/'` add करना होगा।

---

## 📁 Project Structure

```
balaji-rail-glass-full-project/
├── public/
│   ├── images/          ← सभी product images (25 photos)
│   ├── favicon.ico
│   └── robots.txt
├── src/
│   ├── components/      ← Reusable UI components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Layout.tsx
│   │   ├── ProductCard.tsx
│   │   ├── CollectionCard.tsx
│   │   └── ui/          ← shadcn/ui components
│   ├── data/
│   │   └── products.ts  ← सभी products, collections & images data
│   ├── pages/
│   │   ├── Index.tsx     ← Homepage
│   │   ├── Products.tsx  ← Product catalog
│   │   ├── ProductDetail.tsx
│   │   ├── About.tsx
│   │   ├── Gallery.tsx
│   │   ├── Contact.tsx
│   │   ├── Cart.tsx
│   │   └── Checkout.tsx
│   ├── App.tsx           ← Routes & providers
│   └── main.tsx          ← Entry point
├── index.html
├── vite.config.ts
├── tailwind.config.ts
└── package.json
```

---

## 🖼️ Images बदलना

सभी images `public/images/` folder में हैं। अपनी real product photos से replace करने के लिए:

1. अपनी photo का नाम वही रखें जो पहले से है (e.g., `glass_railings.jpg`)
2. `public/images/` में replace करें
3. Rebuild करें: `npm run build`

Image names reference `src/data/products.ts` में `img` object में defined हैं।

---

## 📞 Contact Info (Code में)

Website में hardcoded contact details:
- **Phone:** +91 95491 95708
- **Email:** info@balajirailglass.com
- **Location:** Industrial Area, Jaipur, Rajasthan
- **Hours:** Mon–Sat 9am–8pm

बदलने के लिए: `src/pages/Contact.tsx` और `src/components/Footer.tsx` edit करें।

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server (port 8080) |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | ESLint check |
| `npm run test` | Run tests |
