# Angha Singh — Portfolio

A dark, glassmorphic, aurora-themed developer portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Lenis smooth scroll.

## Run it locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

The static output lands in `dist/` — deploy that folder to Vercel, Netlify, GitHub Pages, or any static host.

## Things to personalize before publishing

1. **Resume** — the "Download Resume" button links to `/resume.pdf`. Drop your actual resume PDF into the `public/` folder as `resume.pdf`.
2. **Social links** — update the placeholder GitHub/LinkedIn URLs in `src/components/Hero.jsx` and `src/components/Footer.jsx`.
3. **Contact form** — works out of the box using a `mailto:` link: when someone submits it, their own email app opens with the message pre-filled and addressed to you (`singhngha2@gmail.com`), and they hit send from there. No setup needed.

   If you'd rather have messages land in your inbox silently, without opening the visitor's email app, switch to EmailJS instead:
   - Create a free account at emailjs.com
   - Connect an email service (Service ID) and create a template with `{{name}}`, `{{email}}`, `{{message}}` variables (Template ID)
   - Copy your Public Key from Account → General
   - In `src/components/Contact.jsx`, set `USE_EMAILJS = true` and fill in `SERVICE_ID`, `TEMPLATE_ID`, `PUBLIC_KEY`
4. **Projects & certifications** — `src/components/Projects.jsx` and `src/components/Certifications.jsx` currently show placeholder cards. Swap in real titles, descriptions, tags, and links as you ship things.
5. **Favicon** — `public/favicon.svg` is a simple placeholder mark; swap it for your own if you'd like.

## Notes on the tech stack

- **Three.js** was intentionally swapped for a lightweight custom Canvas "neural field" (`src/components/NeuralField.jsx`) — a field of connecting nodes that brightens near the cursor, echoing the AI/ML theme without the bundle-size and setup overhead of a full 3D scene. If you'd like a true Three.js/R3F scene instead, it's a drop-in replacement for that component.
- **GSAP** was replaced with Framer Motion's `whileInView` / `useScroll` for all scroll-triggered reveals, so the whole animation system runs on one library.
- Respects `prefers-reduced-motion` throughout (Lenis, canvas motion, and CSS animations all back off).
- Custom cursor auto-disables on touch devices.

## Folder structure

```
src/
  components/   → one file per section (Hero, About, Skills, Education, Projects,
                  Certifications, Journey, Quote, Contact, Footer) + shared bits
                  (Loader, Navbar, CustomCursor, ScrollProgress, NeuralField)
  App.jsx        → page composition + Lenis setup
  index.css      → design tokens, glass/aurora/grid utilities
tailwind.config.js → color palette, fonts, custom animations
```
