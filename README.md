# Forma Studio — Design Agency Homepage

A modern, responsive design agency homepage built with **Next.js 14** (App Router), **Tailwind CSS**, and **Lucide React** icons.

## 🚀 Live Demo

> Deploy to Vercel: [https://vercel.com/new](https://vercel.com/new) → Import this repo

---

## 🛠 Tech Stack

| Tool | Purpose |
|---|---|
| Next.js 14 (App Router) | Framework & routing |
| Tailwind CSS | Utility-first styling |
| Lucide React | Icon library |
| next/font | Optimized Google Fonts (Playfair Display + DM Sans) |
| next/image | Image optimization |

---

## 📁 Folder Structure

```
design-agency/
├── app/
│   ├── layout.js        # Root layout — metadata, fonts, dark mode
│   ├── page.js          # Home page — composes all sections
│   └── globals.css      # Global styles + Tailwind base
├── components/
│   ├── Navbar.js        # Sticky nav with dark mode toggle & mobile menu
│   ├── Hero.js          # Full-screen hero with animations
│   ├── Services.js      # 4 service cards
│   ├── Portfolio.js     # 6-project grid with hover effects
│   ├── Contact.js       # Contact form with validation
│   └── Footer.js        # Minimal footer
├── public/              # Static assets
├── tailwind.config.js
├── postcss.config.js
└── next.config.js
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js 18.17+
- npm or yarn

### Installation

```bash
# Clone the repo
git clone https://github.com/your-username/design-agency.git
cd design-agency

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## ✨ Features

### Sections
- **Hero** — Full-screen with gradient mesh, floating elements, animated marquee, stats
- **Services** — 4 cards (UI/UX, Web Dev, Branding, Digital Marketing) with hover animations
- **Portfolio** — 6-project grid with hover overlay and image zoom via `next/image`
- **Contact** — Validated form (name, email, message) with loading state & success message

### Bonus Features
- ✅ **Dark mode toggle** — Persisted to `localStorage`
- ✅ **Tailwind CSS** — Entire styling system
- ✅ **SEO metadata** — Title, description, OpenGraph in `layout.js`
- ✅ **Next/Image** — Optimized remote images in Portfolio
- ✅ **Scroll-triggered animations** — `IntersectionObserver` on all sections
- ✅ **Responsive** — Mobile-first, fully responsive across all breakpoints
- ✅ **Mobile navigation** — Hamburger menu with smooth open/close
- ✅ **Form validation** — Client-side with field-level errors and success state
- ✅ **Grain texture overlay** — Atmospheric noise texture via SVG filter
- ✅ **Marquee animation** — CSS-animated scrolling ticker in hero

---

## 🎨 Design Decisions

- **Color palette**: Warm cream + deep ink with gold accents — refined, editorial feel
- **Typography**: Playfair Display (display/headings) + DM Sans (body) — high contrast pairing
- **Aesthetic**: Luxury editorial — not trendy purple gradients, but something memorable
- **Animations**: CSS-only where possible; `IntersectionObserver` for scroll reveals; stagger delays for card grids

---

## 📝 Assumptions

- No backend — form submission is simulated with a 1.4s timeout
- Portfolio images are from Unsplash (configured in `next.config.js`)
- Dark mode defaults to system preference on first visit, then persists user choice
