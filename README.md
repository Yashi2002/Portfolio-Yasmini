# Yasmini Gyawali — Portfolio

A premium, dark-mode personal portfolio for a Full Stack Engineer, AI Researcher, and Licensed Computer Engineer. Built with a Vercel/Linear-inspired aesthetic: glassmorphism, animated gradients, film-grain noise, scroll-reveal motion, and micro-interactions throughout.

## Tech Stack

- **React + TypeScript**
- **Vite** (build tooling)
- **Tailwind CSS** (design system / theming)
- **Framer Motion** (animations, parallax, scroll progress, reveals)
- **Lucide Icons** (+ inline brand SVGs for GitHub/LinkedIn)

## Getting Started

```bash
npm install
npm run dev      # start dev server at http://localhost:5173
npm run build    # type-check + production build to /dist
npm run preview  # preview the production build
```

## Project Structure

```
src/
  App.tsx                     # page composition + scroll progress bar
  index.css                   # Tailwind layers, fonts, glass/noise utilities
  lib/
    data.ts                   # ALL content (edit copy/links here)
    utils.ts                  # cn() class merge helper
  hooks/
    useActiveSection.ts       # nav active-section highlighting
  components/
    background/AmbientBackground.tsx   # gradient blobs, grid, noise
    layout/        Navbar, Footer
    ui/            Section, Reveal, AnimatedNumber, Button, BrandIcons
    sections/      Hero, Impact, About, Projects, Research,
                   Experience, Skills, Leadership, Certifications, Contact
```

## Editing Content

All text, links, projects, experience, skills, etc. live in **`src/lib/data.ts`**.
The section components are presentational — update the data file and the UI follows.

### Things to personalize

- **Resume** — replace `public/resume.pdf` with your actual resume (the Download Resume buttons point here).
- **Links** — update `PROFILE.socials` (GitHub, LinkedIn, ResearchGate) and `PROFILE.email` in `data.ts`.
- **Project links** — each project's `links` array in `data.ts` (GitHub / Live Demo / Case Study URLs).
- **Publication link** — the "Read Publication" button in `components/sections/Research.tsx`.
- **Portrait** — `src/assets/yasmini.webp` (optimized from the original photo).

## Notes

- The contact form opens the visitor's mail client pre-filled (no backend required). Swap in a form
  service (Formspree, Resend, etc.) in `components/sections/Contact.tsx` if you want server delivery.
- Project cards use generated gradient headers as placeholders — drop in real screenshots by
  adding an image to each project and rendering it in `ProjectVisual`.
- Respects `prefers-reduced-motion`. Fully responsive (mobile / tablet / desktop).
