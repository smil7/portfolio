# Osama Abdulghani · Portfolio

My personal site: **MLOps / AI Platform Engineer**. I build the platform that takes AI agents and ML models from prototype to production.

Live: **https://smil7.github.io/portfolio/**

![Hero section of the portfolio: the name OSAMA ABDULGHANI in huge condensed type over chalk pitch lines on dark asphalt](docs/screenshot.webp)

The design concept is **street football**: a floodlit concrete cage at golden hour turning into night. Chalk pitch markings, concrete grain, a pitch-green and sunset-orange palette, and football labels above plain headings ("The Squad" above "Projects") so recruiters can still find everything fast.

## Sections

| Label | Section | What's there |
|---|---|---|
| Kickoff | Navbar | Sticky nav, resume button, mobile menu, a rolling-ball scroll indicator |
| | Hero | Name, headline, roles I'm open to |
| The Squad | Projects | A tactical board with projects as players (stacked cards on phones) |
| Transfer History | Career | Expandable experience rows, plus education ("Academy") |
| Player Card | Skills | An original match-day pass card with stat bars, and grouped skill chips |
| Trophy Cabinet | Certifications & Publication | AWS, SnowPro, Springer paper |
| Off the Pitch | About | Bio and community leadership |
| Final Whistle | Contact | EmailJS contact form and direct links |

## Stack

- [React 19](https://react.dev) + [Vite 6](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com) (design tokens in `src/index.css` under `@theme`)
- [framer-motion](https://motion.dev) for the slide-in "pass" animations, respecting `prefers-reduced-motion`
- [EmailJS](https://www.emailjs.com) for the contact form
- Fonts from Google Fonts: Anton (display), Space Grotesk (subheadings), Inter (body)
- All illustrations are original inline SVG: no stock photos

## Project layout

```
src/
  data/                  content only: edit these to update the site
    profile.js           name, headline, bio, links, nav
    projects.js          projects + their spot on the tactical board
    career.js            experience and education
    skills.js            player-card stats and skill groups
    trophies.js          certifications and publication
  components/
    layout/              Navbar, MobileMenu, ScrollBall, Footer
    sections/            Hero, Projects, Career, Skills, Trophies, About, Contact
      projects/          TacticalBoard, ProjectCard
    ui/                  SectionHeading, Button, Chip, Reveal, PitchLines, Ball
public/
  favicon.svg, og-image.png, resume.pdf
```

To add a project, append an object to `src/data/projects.js` (the comment at the top explains each field and the board coordinates).

## Run locally

Requires Node 20+.

```bash
npm install
npm run dev        # http://localhost:5173/portfolio/
```

The contact form needs EmailJS keys. Create a `.env` file in the project root (it is gitignored, never commit it):

```bash
VITE_SERVICE_ID=your_service_id
VITE_TEMPLATE_ID=your_template_id
VITE_PUBLIC_KEY=your_public_key
```

The EmailJS template should use the fields `name`, `email` and `message`.

Other scripts:

```bash
npm run lint       # ESLint
npm run build      # production build into dist/
npm run preview    # serve the build locally
```

## Deploy

The site is deployed to GitHub Pages with [`gh-pages`](https://github.com/tschaub/gh-pages):

```bash
npm run deploy     # builds, then pushes dist/ to the gh-pages branch
```

`vite.config.js` sets `base: "/portfolio"` and `package.json` sets `homepage`, so asset paths resolve under `https://smil7.github.io/portfolio/`. In code, use `import.meta.env.BASE_URL` for anything in `public/` (see `profile.resume`).

The EmailJS keys are baked into the build from your local `.env` at build time, so run `npm run deploy` from a machine that has the `.env` file.
