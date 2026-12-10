# Jaya Naga Sri Narina — Developer Portfolio

Modern, responsive developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Updating Links, Projects & Resume

All profile details, social URLs, project repository links, live demo links, and resume path are centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts):

- **Social Profiles**: Update `socials` (`linkedin`, `github`, `hackerrank`) with your actual URLs.
- **Projects**: Update `githubUrl` and `liveDemoUrl` in `projects`. The **Live Demo** button automatically appears once a real `liveDemoUrl` is set.
- **Resume PDF**: Replace `public/resume/Jaya_Naga_Sri_Narina_Resume.pdf` (or update `person.resumePath` in `src/data/portfolio.ts`).

## Local Development Commands

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm run start
```
