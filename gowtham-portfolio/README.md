# Gowtham N — Portfolio

A premium, animated React portfolio built with Vite, Framer Motion and React Icons.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Editing your content

All real content lives in `src/data/` — edit these files, nothing in JSX needs to change:

| File | Controls |
|---|---|
| `src/data/hero.js` | Name, titles, hero description, resume link, socials, hero stats, contact phone/email |
| `src/data/skills.js` | Skill categories and items |
| `src/data/experience.js` | Work experience timeline |
| `src/data/projects.js` | Featured projects (see below) |
| `src/data/education.js` | Education timeline |
| `src/data/profiles.js` | Coding profile cards (GitHub / LinkedIn / LeetCode) |

## Adding / editing a project

1. Drop the screenshot into `src/assets/projects/` (e.g. `project4.png`)
2. Open `src/data/projects.js`, import the image at the top, and add a new object to the `projects` array:

```js
import project4 from "../assets/projects/project4.png";

{
  title: "My New Project",
  duration: "Jun 2026 – Aug 2026",
  description: "One or two sentence summary.",
  features: ["Feature one", "Feature two", "Feature three"],
  technologies: ["React", "Node.js"],
  github: "https://github.com/you/repo",
  live: "https://your-demo-link.com", // optional — omit or leave "" to hide the Live Demo button
  image: project4,
}
```

The Projects section renders every entry automatically — no JSX changes needed.

## Things still marked TODO

A few placeholders need your real links (the resume only had the words "linkedin" / "github" / "link", not actual URLs):

- `src/data/hero.js` -> `socials.linkedin`, `socials.github`
- `src/data/hero.js` -> `contact.linkedin`, `contact.github`
- `src/data/profiles.js` -> GitHub / LinkedIn / LeetCode profile URLs
- `src/data/projects.js` -> each project's `github` and `live` links

Search the codebase for `TODO` to find every spot.

## Replacing placeholder images

- `src/assets/images/profile.png` — your profile photo (any aspect ratio close to 4:5 works best)
- `src/assets/projects/project1.png`, `project2.png`, `project3.png` — your real project screenshots (16:10 works best)

Just overwrite the files — filenames and imports already stay wired up.

## Contact form

The contact form currently only simulates a "sent" state client-side (`src/components/Contact/Contact.jsx`). Wire it up to a service like Formspree, EmailJS, or your own backend endpoint to actually receive messages.

## Tech stack

- React + Vite
- Framer Motion (animations, scroll reveals)
- React Icons
- Plain CSS with a shared design-token file (`src/styles/variables.css`)
