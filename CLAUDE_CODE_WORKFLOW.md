# NR. — Step-by-Step Build Guide for Claude Code in VS Code

This guide documents how to build the NR. personal website using Claude Code inside Visual Studio Code. Follow the stages in order. Do not ask Claude to generate the entire website in one prompt.

---

## Stage 0 — Prepare your computer

### 0.1 Install or verify the tools

You will need:
- Visual Studio Code
- Claude Code extension for VS Code, or the Claude Code setup supported by your account
- Node.js LTS
- Git
- A GitHub account
- A Claude account with Claude Code access

Use official installation instructions for current versions. Avoid copying old commands from random tutorials.

### 0.2 Verify installations

Open a terminal in VS Code and run:

```bash
node --version
npm --version
git --version
```

If a command is not recognized, install or repair that tool before continuing.

### 0.3 Create a workspace

Create a folder for the project, for example:

```text
nr-personal-website/
```

Open that folder in VS Code.

---

## Stage 1 — Add the project reference documents

Create these files in the project root:

```text
nr-personal-website/
├── NR_PROJECT.md
├── DESIGN_SYSTEM.md
├── CONTENT.md
└── CLAUDE_CODE_WORKFLOW.md
```

Copy the corresponding contents from this documentation package into each file.

These files are the project's source of truth. Keep them updated when a decision changes.

### First prompt to Claude

Open Claude Code in VS Code and send:

> Read `NR_PROJECT.md`, `DESIGN_SYSTEM.md`, and `CONTENT.md` completely. Do not write code yet.
>
> Summarize the project goal, audience, brand positioning, design direction, confirmed content, missing content, technical constraints, and quality requirements.
>
> Identify contradictions, risks, and unanswered questions. Do not invent missing information. Confirm that you understand the instruction to avoid generic AI-generated portfolio patterns.
>
> Then propose a staged implementation plan. Wait for my approval before changing files.

Review the response. Correct any misunderstanding before proceeding.

---

## Stage 2 — Inspect and plan the technical foundation

Ask Claude:

> Based on the project documents, propose a maintainable Next.js App Router architecture using TypeScript and Tailwind CSS.
>
> Recommend a small, appropriate dependency set. Explain why each dependency is needed. Use Framer Motion only if there are specific interactions that benefit from it. Do not add unnecessary packages.
>
> Check current compatibility between Next.js, React, TypeScript, and Tailwind. Do not rely on deprecated setup instructions.
>
> Show the proposed folder structure and implementation sequence. Do not build the UI yet.

Review the proposed structure. Keep the initial architecture simple.

Possible starting structure:

```text
app/
  layout.tsx
  page.tsx
  globals.css
components/
  layout/
  sections/
  ui/
content/
  experience.ts
  projects.ts
  creative-work.ts
public/
  images/
  creative/
```

Claude may recommend a better structure. Prefer clarity over excessive abstraction.

---

## Stage 3 — Initialize the Next.js project

If the folder is empty, ask Claude to guide the setup using the current official Next.js approach.

Example setup command (verify current options before running):

```bash
npx create-next-app@latest .
```

Choose:
- TypeScript: Yes
- ESLint: Yes
- Tailwind CSS: Yes
- App Router: Yes
- Source directory: either choice is acceptable; be consistent
- Import alias: use a clear alias such as `@/*`

Do not overwrite existing files without checking them first.

After setup, run the local development server:

```bash
npm run dev
```

Open the local URL printed in the terminal, usually `http://localhost:3000`.

Confirm that the starter application works before designing.

---

## Stage 4 — Build the design foundation first

Prompt Claude:

> Implement the NR. design foundation from `DESIGN_SYSTEM.md`.
>
> First define the design tokens for color, typography, spacing, layout width, borders, and motion. Set up the global font strategy and base styles.
>
> Create only the shared page shell and navigation at this stage. Do not build all content sections yet.
>
> Use a warm charcoal dark palette, off-white text, muted secondary text, and one restrained accent. Choose the accent based on the actual composition rather than defaulting to bright electric blue.
>
> Keep the interface typography-led and editorial. Avoid gradients, glassmorphism, excessive cards, decorative code snippets, and unnecessary animation.
>
> After implementation, explain the files changed and provide a short visual review checklist.

Inspect the local site. Ask Claude to correct visual issues before proceeding.

---

## Stage 5 — Build the homepage hero

Prompt Claude:

> Build the homepage hero using the approved design foundation and the working copy in `CONTENT.md`.
>
> The hero should introduce Nonito Ramirez as a software engineer with 11 years of experience in backend development, financial integrations, and application engineering.
>
> Use typography, alignment, whitespace, and a strong grid to create visual interest. Do not add a portrait, stock image, fake metrics, decorative code, or generic developer illustration.
>
> Keep the language direct, credible, and human. Do not exaggerate seniority or invent achievements.
>
> Make the hero responsive and accessible. Review mobile and desktop behavior.

Review the copy and layout. The hero should be clear within a few seconds.

---

## Stage 6 — Add content sections one at a time

Do not ask Claude to build every section in one pass. Use one prompt per section.

### 6.1 About

> Build the About section using `CONTENT.md`. Keep engineering as the primary identity. Include creative interests and ministry naturally as part of Nonito's personal story. Do not invent personal details.

### 6.2 Experience

> Build the experience timeline from the verified dates and responsibilities in `CONTENT.md`. Company names are not provided, so do not fabricate them. Use a tasteful treatment for undisclosed company names or ask me how to present them before publishing.

### 6.3 Expertise

> Present confirmed skills in meaningful groups. Distinguish core technologies from basic experience and tools. Do not add unconfirmed technologies. Avoid a wall of technology logos or arbitrary proficiency percentages.

### 6.4 Selected work

> Create a project/case-study structure using only work that can be discussed publicly. The projects listed are topics, not permission to reveal confidential details. Use generalized descriptions and clearly mark content awaiting my approval. Do not invent metrics, clients, screenshots, or results.

### 6.5 Creative works

> Build a gallery that can display my own poster, tarpaulin, shirt, and video work once I provide the assets. Do not use stock assets as if they were my work. Include accessible image descriptions and a usable media preview. Keep the gallery visually consistent with the editorial design.

### 6.6 Beyond the Code

> Present my youth ministry journey using the verified details in `CONTENT.md`. Keep it personal and respectful. Do not make assumptions about beliefs, church responsibilities, or achievements beyond the supplied facts.

### 6.7 Contact

> Build a simple contact section using `nonits.ramirez@gmail.com`. Do not show GitHub, LinkedIn, or resume download links until I provide those destinations/files. Ensure the email action works.

---

## Stage 7 — Visual critique and refinement

After each major section, inspect the local website in a browser.

Ask Claude to critique the actual implementation:

> Review the current implementation as a demanding senior product designer and frontend engineer.
>
> Evaluate visual hierarchy, typography, grid alignment, spacing, content density, consistency, mobile behavior, accessibility, and interaction quality.
>
> Identify the five most important issues. Be specific about what looks generic, awkward, inconsistent, or unnecessary. Do not praise the work just to be agreeable.
>
> Propose the smallest set of changes that will materially improve the result. Wait for approval before making broad redesigns.

Use screenshots or browser inspection when available. Do not rely only on Claude's description of its own work.

---

## Stage 8 — Responsive, accessibility, and performance checks

Prompt Claude:

> Audit the website for mobile, tablet, and desktop layouts. Check for overflow, awkward line breaks, navigation usability, spacing, and touch targets.
>
> Audit semantic HTML, heading hierarchy, keyboard navigation, visible focus, color contrast, alt text, form labels, and reduced-motion behavior.
>
> Review image sizes, font loading, layout shift, client-side JavaScript, metadata, and unnecessary dependencies.
>
> Fix confirmed issues and report anything that still needs manual review.

Test at different viewport widths in the browser.

---

## Stage 9 — Content and privacy review

Before public release, verify:
- All company names and dates are accurate.
- The 11-year experience statement is appropriate and consistent.
- No fake metrics or testimonials exist.
- No client secrets, credentials, endpoints, transaction data, or proprietary screenshots are included.
- All creative images are Nonito's work and approved for publication.
- Ministry details are accurate and appropriate to publish.
- Email address is correct.
- GitHub and LinkedIn links remain hidden until supplied.
- Resume download is hidden until a real resume PDF exists.

Ask Claude to scan the project for placeholders, fake links, and unsupported claims.

---

## Stage 10 — Git and GitHub

Initialize Git if the project is not already a repository:

```bash
git init
git status
```

Review `.gitignore`. Never commit `.env` files, credentials, private assets, or confidential company information.

Make a first commit after the local project works:

```bash
git add .
git commit -m "Initial NR personal website"
```

Create a new empty GitHub repository. Follow GitHub's current instructions to connect the local repository and push.

Do not put secrets in the repository.

---

## Stage 11 — Production build and Vercel deployment

Run the production build locally:

```bash
npm run build
```

Fix errors before deployment.

Then:
1. Sign in to Vercel.
2. Import the NR GitHub repository.
3. Confirm the detected Next.js settings.
4. Deploy a preview.
5. Test the preview on desktop and mobile.
6. Fix any deployment-specific issues.
7. Deploy to production only after approval.

---

## Stage 12 — Domain setup

The preferred domain is `nonitoramirez.com`; availability and ownership have not yet been verified.

After purchasing or confirming ownership:
1. Add the domain in Vercel project settings.
2. Follow the exact DNS records Vercel provides.
3. Configure the preferred canonical domain.
4. Wait for DNS and SSL provisioning.
5. Test HTTPS, redirects, and the live site.

Never guess DNS values. Use the values shown in the active Vercel dashboard.

---

## Stage 13 — Final launch checklist

- [ ] Site content is accurate and approved.
- [ ] Desktop, tablet, and mobile reviewed.
- [ ] Keyboard and accessibility basics checked.
- [ ] Reduced-motion behavior checked.
- [ ] No broken links or placeholder buttons.
- [ ] Email link works.
- [ ] GitHub and LinkedIn hidden until provided.
- [ ] Resume link hidden until PDF is ready.
- [ ] Creative assets approved and optimized.
- [ ] Metadata, title, description, and social preview configured.
- [ ] Favicon and site icon configured.
- [ ] Production build passes.
- [ ] GitHub repository contains no secrets.
- [ ] Vercel production deployment tested.
- [ ] Domain and HTTPS verified.

## Working rules for every Claude session

At the start of a new session:

> Read `NR_PROJECT.md`, `DESIGN_SYSTEM.md`, and `CONTENT.md` before making changes. Inspect the existing implementation and Git status. Summarize the current state and the next intended task. Do not overwrite working code or make unrelated changes.

At the end of each session:

> Summarize what changed, list the files modified, explain how I can test the changes, identify unresolved issues, and recommend the next small step. Update the project documents if an approved decision or confirmed fact changed.

**Core rule:** Work in small, reviewable increments. Claude should explain important decisions, but the browser result—not the generated code alone—is what determines whether the design is good.
