# Knowledge Base App

A pixel-accurate React + Tailwind CSS implementation of the Worcspace Knowledge Base UI — built as a front-end developer assignment.

---

## 📸 Screenshots

| Screen 1 – Knowledge Base Home | Screen 2 – Create New Modal |
|---|---|
| Grid of knowledge base cards with sidebar and header | Right-side drawer with form fields |

---

## 🛠️ Tech Stack

- **React 18** (functional components + hooks)
- **Tailwind CSS** (utility-first styling)
- **Lucide React** (icon library)

---

## 📁 Folder Structure

```
knowledge-base-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Top navigation bar
│   │   ├── Sidebar.jsx         # Left navigation sidebar
│   │   ├── KnowledgeBasePage.jsx  # Main page with grid + search
│   │   ├── KnowledgeCard.jsx   # Individual card component
│   │   ├── CreateModal.jsx     # "Create New" drawer/modal
│   │   └── Pagination.jsx      # Bottom pagination controls
│   ├── App.jsx                 # Root layout
│   ├── index.js                # React entry point
│   └── index.css               # Tailwind directives + global styles
├── tailwind.config.js
├── package.json
└── README.md
```

---

## 🚀 Run Locally

### Prerequisites
- **Node.js** (v16 or higher) — [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Steps

```bash
# 1. Clone the repository (after uploading to GitHub)
git clone https://github.com/YOUR_USERNAME/knowledge-base-app.git

# 2. Navigate into the project
cd knowledge-base-app

# 3. Install dependencies
npm install

# 4. Install Tailwind CSS and its peer dependencies
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init

# 5. Start the development server
npm start
```

The app will open at **http://localhost:3000** in your browser.

---

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized `build/` folder ready for deployment.

---

## 🐙 Upload to GitHub

### First time setup

```bash
# 1. Initialize git in the project folder (if not done)
git init

# 2. Add all files
git add .

# 3. Commit
git commit -m "Initial commit: Knowledge Base UI"

# 4. Create a new repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/knowledge-base-app.git

# 5. Push
git branch -M main
git push -u origin main
```

### Subsequent updates

```bash
git add .
git commit -m "Your commit message"
git push
```

---

## 🌐 Deploy (Free Options)

### Option 1 — Vercel (Recommended, easiest)

1. Go to [vercel.com](https://vercel.com) → Sign up / Log in with GitHub
2. Click **"Add New Project"**
3. Import your `knowledge-base-app` repository
4. Leave all settings as default (Vercel auto-detects React)
5. Click **Deploy**

Your app will be live at: `https://knowledge-base-app.vercel.app`

---

### Option 2 — Netlify

1. Go to [netlify.com](https://netlify.com) → Sign up / Log in
2. Click **"Add new site" → "Import an existing project"**
3. Connect GitHub and select your repo
4. Set:
   - **Build command:** `npm run build`
   - **Publish directory:** `build`
5. Click **Deploy site**

---

### Option 3 — GitHub Pages

```bash
# 1. Install gh-pages
npm install -D gh-pages

# 2. Add to package.json:
#    "homepage": "https://YOUR_USERNAME.github.io/knowledge-base-app"
#    Under "scripts":
#      "predeploy": "npm run build"
#      "deploy": "gh-pages -d build"

# 3. Deploy
npm run deploy
```

---

## ✅ Features Implemented

- [x] Pixel-accurate UI from Figma design
- [x] Responsive layout with fixed Header + Sidebar
- [x] Knowledge Base card grid (3 columns)
- [x] Search bar to filter cards
- [x] **"Create New" button** — opens right-side drawer
- [x] Create form with Name, Description, Vector Store, LLM Embedding Model
- [x] New cards appear in the grid after creation
- [x] Three-dot menu on each card (Edit / Delete options)
- [x] Pagination controls with rows-per-page selector
- [x] Primary color: `#4F46E5`, Secondary: `#1E1B4B`
- [x] Clean component-based architecture
- [x] Reusable components with proper naming conventions

---

## 🎨 Design Tokens

| Token | Value |
|---|---|
| Primary Color | `#4F46E5` |
| Secondary / Dark | `#1E1B4B` |
| Font | Inter |
| Border Radius | `rounded-md` (6px) |
| Card Border | `border-gray-200` |
