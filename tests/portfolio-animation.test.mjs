import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const readSource = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("Framer Motion is installed and reduced-motion behavior is configured", async () => {
  const [packageJson, page, hero, scrollEffects] = await Promise.all([
    readSource("package.json").then(JSON.parse),
    readSource("src/app/page.tsx"),
    readSource("src/components/Hero.tsx"),
    readSource("src/components/ScrollEffects.tsx"),
  ]);

  assert.ok(packageJson.dependencies["framer-motion"]);
  assert.match(page, /<MotionConfig reducedMotion="user">/);
  assert.match(hero, /useReducedMotion/);
  assert.doesNotMatch(scrollEffects, /CustomCursor/);
  assert.doesNotMatch(page, /CustomCursor/);
});

test("hero keeps the full name on one line, types through roles, and moves its particle mesh", async () => {
  const [portfolio, hero, css] = await Promise.all([
    readSource("src/data/portfolio.ts"),
    readSource("src/components/Hero.tsx"),
    readSource("src/app/globals.css"),
  ]);

  assert.match(portfolio, /"AI & Machine Learning Student"/);
  assert.match(portfolio, /"Python Developer"/);
  assert.match(portfolio, /"Full-Stack Developer"/);
  assert.match(hero, /Array\.from\(portfolioConfig\.person\.name\)/);
  assert.match(hero, /whitespace-nowrap/);
  assert.match(hero, /characterIndex/);
  assert.match(hero, /heroParticles = Array\.from\(\{ length: 18 \}/);
  assert.match(hero, /--pointer-x/);
  assert.match(css, /@keyframes\s+particle-float/);
  assert.match(css, /@keyframes\s+mesh-pan/);
  assert.match(css, /@keyframes\s+ambient-pan/);
});

test("scroll, card, counter, and timeline effects are wired to their sections", async () => {
  const [scroll, heading, projects, skills, achievements, education, css] = await Promise.all([
    readSource("src/components/ScrollEffects.tsx"),
    readSource("src/components/SectionHeading.tsx"),
    readSource("src/components/Projects.tsx"),
    readSource("src/components/Skills.tsx"),
    readSource("src/components/Achievements.tsx"),
    readSource("src/components/Education.tsx"),
    readSource("src/app/globals.css"),
  ]);

  assert.match(scroll, /useScroll\(\)/);
  assert.match(scroll, /scaleX: scrollYProgress/);
  assert.match(heading, /whileInView="visible"/);
  assert.match(projects, /useCardTilt\(5\)/);
  assert.match(projects, /whileInView=\{\{ opacity: 1, scale: 1, y: 0 \}\}/);
  assert.match(skills, /useCardTilt\(2\.5\)/);
  assert.match(achievements, /requestAnimationFrame\(step\)/);
  assert.match(education, /scaleY: scrollYProgress/);
  assert.match(css, /@keyframes\s+border-orbit/);
  assert.match(css, /prefers-reduced-motion/);
});

test("actual project repositories remain configured", async () => {
  const portfolio = await readSource("src/data/portfolio.ts");
  assert.ok(portfolio.includes("https://github.com/Jayanagasri-58/ProjectSpace"));
  assert.ok(portfolio.includes("https://github.com/Jayanagasri-58/Customer-churn-prediction"));
});

test("about is photo-free and skills use the five requested categories", async () => {
  const [about, skills, portfolio] = await Promise.all([
    readSource("src/components/About.tsx"),
    readSource("src/components/Skills.tsx"),
    readSource("src/data/portfolio.ts"),
  ]);

  assert.doesNotMatch(about, /<Image|<img/i);
  assert.match(about, /title="Get to know me!"/);
  for (const category of [
    "Programming Languages",
    "Web Development",
    "AI & Machine Learning",
    "Databases",
    "Tools & Others",
  ]) {
    assert.ok(portfolio.includes(`title: "${category}"`));
  }
  assert.match(skills, /lg:grid-cols-5/);
});

test("hero renders continuously rotating 3D AI globe without profile photos", async () => {
  const [hero, globe] = await Promise.all([
    readSource("src/components/Hero.tsx"),
    readSource("src/components/HeroAiGlobe.tsx"),
  ]);

  assert.doesNotMatch(hero, /<Image|<img|jaya-profile/i);
  assert.match(hero, /<HeroAiGlobe\s*\/>/);
  assert.match(globe, /requestAnimationFrame/);
  assert.match(globe, /useReducedMotion/);
  assert.match(globe, /orbitRings/);
  assert.match(globe, /platformGroup/);
  assert.match(globe, /"AI"/);
});

test("project cards are image-free and preserve repository links", async () => {
  const projects = await readSource("src/components/Projects.tsx");
  assert.doesNotMatch(projects, /<Image|<img/i);
  assert.match(projects, /project-gradient-aura/);
  assert.match(projects, /target="_blank"/);
});

test("sections follow full-width vertical stacked order without side-by-side dashboard columns", async () => {
  const page = await readSource("src/app/page.tsx");
  const order = [
    "<Hero />",
    "<About />",
    "<Skills />",
    "<Projects />",
    "<Achievements />",
    "<Education />",
    "<Contact />",
  ];
  let prevIdx = -1;
  for (const tag of order) {
    const idx = page.indexOf(tag);
    assert.ok(idx > prevIdx, `Expected ${tag} after previous section`);
    prevIdx = idx;
  }
  assert.doesNotMatch(page, /xl:grid-cols-12/);
});

test("hero places social icons horizontally below CTA buttons and contact removes Developer Profiles", async () => {
  const [portfolio, hero, contact, socialLinks] = await Promise.all([
    readSource("src/data/portfolio.ts"),
    readSource("src/components/Hero.tsx"),
    readSource("src/components/Contact.tsx"),
    readSource("src/components/SocialLinks.tsx"),
  ]);

  assert.ok(portfolio.includes('email: "jayanagasri2007@gmail.com"'));
  assert.ok(portfolio.includes('collegeEmail: "24P31A42I0@acet.ac.in"'));
  assert.ok(
    portfolio.includes("https://mail.google.com/mail/?view=cm&fs=1&to=jayanagasri2007@gmail.com")
  );
  assert.ok(portfolio.includes('resumePath: "/resume/Jaya_Naga_Sri_Narina_Resume(1).pdf"'));
  const resumeBytes = await readFile(
    new URL("../public/resume/Jaya_Naga_Sri_Narina_Resume(1).pdf", import.meta.url)
  );
  assert.equal(resumeBytes.subarray(0, 5).toString("utf8"), "%PDF-");
  assert.ok(resumeBytes.length > 100_000);
  assert.doesNotMatch(hero, /<motion\.aside/);
  assert.doesNotMatch(hero, /Download Resume/);
  assert.doesNotMatch(hero, /\bdownload=/);
  assert.match(
    hero,
    /href=\{portfolioConfig\.person\.resumePath\}[\s\S]*?target="_blank"[\s\S]*?rel="noopener noreferrer"[\s\S]*?View Resume/
  );
  assert.match(hero, /aria-label="Social media profiles"[\s\S]*flex flex-wrap items-center gap-3/);
  assert.match(hero, /gmailComposeUrl/);
  assert.match(hero, /BrandIcon id="gmail"/);
  assert.match(socialLinks, /id === "gmail"/);
  assert.doesNotMatch(contact, /Developer Profiles/);
  assert.doesNotMatch(contact, /SocialIconRow/);
  assert.match(contact, /portfolioConfig\.person\.collegeEmail/);
  assert.match(contact, /mailto:\$\{contact\.address\}/);
});
