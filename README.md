# React Portfolio (Vite + Vercel)

A clean, responsive portfolio website built with React and Vite, ready for one-click deployment to Vercel.

## Features

- Single-page portfolio layout
- Hero, about, projects, skills, and contact sections
- Responsive card/grid design
- Fast build and local development with Vite
- Vercel-ready deployment configuration

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Start local development

```bash
npm run dev
```

Visit the URL printed in your terminal (usually `http://localhost:5173`).

### 3) Build for production

```bash
npm run build
```

The optimized output is generated in `dist/`.

## Customize Your Portfolio

Edit `src/App.jsx` to update:

- Your name and introduction
- Project cards
- Skills list
- Contact email and links

Edit `src/App.css` for visual styling and layout.

## Deploy to Vercel

### Option A: Vercel Dashboard

1. Push this repository to GitHub.
2. Import the repo in Vercel.
3. Keep defaults:
   - Framework: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**.

### Option B: Vercel CLI

```bash
npm i -g vercel
vercel
```

Follow the prompts and Vercel will create your project and deploy it.
