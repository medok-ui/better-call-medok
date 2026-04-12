# 🧑‍⚖️ Better Call Medok

> _"I don't follow the documentation. I make the documentation follow ME."_

A personal freelance landing page built with **Angular 21**, styled as a parody of _Better Call Saul_ — because every great front-end developer deserves their own cinematic intro.

🔗 **Live site:** [better-call-medok.vercel.app](https://better-call-medok.vercel.app/)

---

## 📸 Overview

**Better Call Medok** is a single-page portfolio/landing site that positions a front-end developer as the shadiest, most brilliant fixer in the business. The humor runs throughout:

- Services named _Code Laundering_ and _DUI (Design Under Influence)_
- Fake testimonials from Breaking Bad characters
- A FAQ section that answers in character
- Legal-sounding fine print in the footer

---

## 🛠 Tech Stack

| Layer     | Technology                         |
| --------- | ---------------------------------- |
| Framework | Angular 21 (standalone components) |
| Rendering | SSR via `@angular/ssr` + Express   |
| Styling   | SCSS + custom web fonts            |
| State     | Angular Signals                    |
| Forms     | Reactive Forms                     |
| Hosting   | Vercel                             |
| Linting   | ESLint + `@typescript-eslint`      |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── core/
│   │   └── constants/          # Nav links, services, testimonials, FAQ data
│   ├── features/
│   │   ├── hero/               # Full-screen hero section
│   │   ├── about/              # About the "lawyer" section
│   │   ├── practice-areas/     # Services / specialties
│   │   ├── testimonials/       # Client quotes
│   │   └── faq/                # Accordion FAQ
│   ├── layout/
│   │   ├── header/             # Fixed navigation header
│   │   └── footer/             # Contact form + map
│   └── shared/
│       ├── components/         # Reusable card components
│       └── interfaces/         # TypeScript interfaces
├── _fonts.scss                 # Custom font-face declarations
├── _reset.scss                 # CSS reset
└── styles.scss                 # Global styles
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- npm 11+
- Angular CLI 21

### Installation

```bash
git clone https://github.com/your-username/better-call-medok.git
cd better-call-medok
npm install
```

### Development Server

```bash
npm start
# or
ng serve
```

Open [http://localhost:4200](http://localhost:4200) in your browser. The app reloads automatically on file changes.

### Production Build

```bash
npm run build
```

Build artifacts are output to `dist/better-call-medok/`.

### SSR Server

```bash
npm run serve:ssr:better-call-medok
# Listens on http://localhost:4000
```

### Run Tests

```bash
npm test
```

Uses [Vitest](https://vitest.dev/) as the test runner.

---

## 🔧 Configuration

Contact details and copy are centralized in two files:

- `src/app/core/constants/contact.constants.ts` — Telegram, email, address, map link
- `src/app/core/constants/landing.data.ts` — Nav links, services, testimonials, FAQ items

---

## 📦 Deployment

The project is deployed to **Vercel**.

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

Or simply push to your connected GitHub repository — Vercel will build and deploy automatically.

---

## 🎨 Fonts

| Font        | Weight             | Usage             |
| ----------- | ------------------ | ----------------- |
| Integral CF | 700                | Headings, logo    |
| Satoshi     | 500                | Body text, quotes |
| DM Sans     | 400                | Form fields       |
| Montserrat  | 500 / 600 / italic | Service cards     |

All fonts are self-hosted as `.woff2` in `public/assets/fonts/`.

---

## 📐 Code Style

- **OnPush** change detection on all components
- **Signals** for local component state
- **Standalone components** (no NgModules)
- **Explicit access modifiers** enforced via ESLint
- **Explicit return types** required on all functions
- Single quotes, 2-space indentation

---

## 📄 License

© 2026 Medok Jesus & Associates. No warranties expressed or implied.  
_If you're a cop, you have to tell me._
