# Israel Avendano Jr. Portfolio

Build my personal portfolio as a single-page site. I'm attaching a design reference (an HTML export plus screenshots). Match its look and layout exactly. Your job is to bring it to life with motion, fill in the content gaps, and finish it to the standard of a top product company's marketing site. Do not redesign it.

## Stack
React + TypeScript + Vite + Tailwind. Use Framer Motion for animation. Keep all copy in one typed file (`src/content.ts`) so I can edit text without touching components.

## Visual system (copy exactly from the reference)
- Colors: background #FFFFFF, ink #0B0B0B, body #222222, secondary #3D3D3D, muted #595959, hairlines #DADADA, accent #2F4BFF (used sparingly: the period after my name, the "@", the status dot, the row number of the open row, focus rings).
- Type: Space Grotesk (500/600) for display and row titles; Inter (400/500/600) for UI and body.
  - Name (H1): clamp(64px, 13vw, 184px), line-height 0.86, letter-spacing -0.055em, two lines ("Israel" / "Avendano Jr."), accent period.
  - Row titles: 24px, weight 500, letter-spacing -0.02em.
  - Section labels: 13px, weight 600, uppercase, letter-spacing 0.08em.
  - Panel summary sentence: Space Grotesk 26px, line-height 1.3.
- Layout: content max-width 1200px with 32px side padding. Sections are separated by 1px #0B0B0B top rules, with a label column on the left (about 200px) and content on the right. Index rows are divided by 1px #DADADA rules.
- Theme tiles: a 4-column grid with 1px black gaps and a 1px black border (the black shows through the gaps as rules), white cells, a 28px Space Grotesk heading and a 13px caption. Two columns on mobile.
- Chips: pill shape, 1px #0B0B0B border, 13px.
- Footer: a black block, 4px radius, white text, "Let's talk →" in large Space Grotesk.
- No gradients, shadows, glassmorphism, emoji or rounded cards. It's a Swiss editorial look: rules, grid, type.

## Page structure
1. Top bar: "Israel Avendano Jr — Portfolio '26" on the left. On the right: an accent status dot, "Open to connect · Bellevue, WA", and a live Pacific-time clock (e.g. "9:41 PM PT").
2. Hero: the name, then a row with the tagline "Passionate about making interdisciplinary software that helps real people." on the left and "SWE @ EchoMark" on the right.
3. Index: an accordion with 9 numbered rows (number · title · date · +). Clicking a row opens an overview panel below it, using the layout of the open EchoMark row in the reference: meta line → one-sentence summary → 4 theme tiles → a two-column area with a left column (heading "The role"/"The work" + 1–2 short first-person paragraphs) and a right column (heading "Working with" + chips). Add a small "Expand all / Collapse all" text button under the "Index" label.
4. Stack: TypeScript · Python · C++ · React · Express.js · FastAPI · AWS · ROS2 · PyTorch · LLMs.
5. Footer: "Say hi" label, "Open to connecting with folks in SWE, AI, robotics, and beyond.", "Let's talk →" (mailto), LinkedIn, GitHub, a "Copy email" button that shows a small toast saying "Email copied", a "Résumé" download link (/resume.pdf), "© 2026 Israel Avendano Jr" and a "Back to top" link.

## Content tone (important)
Each panel is a high-level overview of the role, not resume bullets. Write in first person, in plain language: what the role is, why it matters, what I focus on. Theme tiles are single words or short phrases with a one-line caption, not metrics. Do not invent facts, numbers, links or employers beyond what's below. Where something is missing, use a visible placeholder like [PAPER LINK].

## Index rows (titles and dates as shown; panel content below)
01 · Software Engineer, EchoMark · 2026–
- Meta: Software Engineer · Jun 2026 – Present · Bellevue, WA
- Summary: "I help build EchoMark's watermarking platform — making it faster, easier to integrate, and ready for the enterprises that depend on it."
- Tiles: APIs — The public API customers build on · Scale — Proving the platform holds up for large clients · Performance — Leaner, faster, cheaper to run · Security — A desktop client that's hard to tamper with
- The role: "My work spans backend and cloud. I design endpoints that customers integrate with directly, build the infrastructure we use to test the product at enterprise scale, and chase down whatever slows it down. On the client side, I make sure watermarking stays on and can't be switched off." / "It's my first role out of school, and it's been a crash course in owning systems end to end, from design doc to production."
- Working with: TypeScript, Node / Express, AWS, Infrastructure as code, C# / .NET

02 · B.S. Computer Science, WWU · 2026
- Facts: Western Washington University, Bellingham, WA, 2023–2026. B.S. Computer Science, minor in Mathematics. During school: autonomous-vehicle research, robotics research, a published paper, ICPC medals, hackathon placings.
- Tiles theme: Foundations, Mathematics, Research, Competition.
- Working with: Algorithms, Systems, Math, C++, Python

03 · Autonomous Vehicle Researcher, Huang Lab · 2025–26
- Facts: Huang Research Lab, Bellingham, WA, Sep 2025 – Jun 2026. Researched how autonomous vehicles can learn from the moments a human driver takes over, so they can spot accident-prone situations early. Built real-time tooling that captures driver takeovers. This led to a published paper (row 05).
- Tiles theme: Autonomy, Human factors, Real-time systems, Published.
- Working with: C++, ROS2, Autoware, RViz, PostgreSQL

04 · Robotics Researcher, MRRP Lab · 2025–26
- Facts: MRRP Lab, Bellingham, WA, Apr 2025 – Apr 2026. Led a 3-person team building a drone that carries out multi-step missions given in plain English, by turning language into formal flight plans, tested in simulation. Fine-tuned a language model and wrapped it in an agent workflow.
- Tiles theme: Language → action, Team lead, Formal planning, Simulation.
- Working with: Python, LLMs, LangGraph, HuggingFace, AWS SageMaker, Gazebo

05 · Co-author, published at IEEE SMC · 2026
- Facts: Second author, IEEE SMC 2026 (IEEE International Conference on Systems, Man, and Cybernetics). The paper is about detecting accident-prone driving scenarios from very few examples, using an approach modelled on human-error theory. Work done at Huang Lab. Link: [PAPER LINK].
- Tiles theme: Few-shot, Safety, Human error, Peer-reviewed.

06 · Gold WA · Bronze PNW, ICPC · Award
- Facts: International Collegiate Programming Contest. Gold in Washington, Bronze in the Pacific Northwest regional. Team-based algorithmic problem solving under time pressure.
- Tiles theme: Algorithms, Teamwork, Speed, Gold + Bronze.

07 · 2nd · OSU × Google Gemini Hackathon · 2026
- Facts: May 2026, 2nd of 100+ teams. Project "Verdict": a multimodal video generator for social issues.
- Working with: React Native, FastAPI, Supabase, Google Gemini API

08 · 2nd · Insforge × Qoder Hackathon · 2026
- Facts: Mar 2026, 2nd of 30+ teams. Project "Snag.": an autonomous shopping agent that tracks prices for you.
- Working with: React Native, FastAPI, Claude API

09 · 6th · Cerebral Valley × Meta Hackathon · 2025
- Facts: Jun 2025, top 6 of 300+ participants. Project "CrowdVision": a crowd-safety platform built on LLaMA 4.
- Working with: React, Flask, TypeScript, Python, LLaMA 4, Roboflow

## Motion (restrained, precise, intentional)
Motion tokens: easing cubic-bezier(0.22, 1, 0.36, 1); durations 160ms (micro), 280ms (UI), 520ms (reveals), 800ms (hero). Exits run about 60% as long as entrances. Animate only transform and opacity, except the accordion's height.

- Page load, in order:
  1. Top bar fades in.
  2. Each line of the name slides up from behind a mask (overflow hidden, translateY 100% → 0), staggered 90ms.
  3. The accent period pops in last.
  4. Tagline and role fade up 12px.
  5. The section rule draws left to right (scaleX 0 → 1).
  6. Index rows stagger in at 40ms each, each one's hairline drawing as it appears.
- Row hover: the number turns accent, the title shifts 6px right, the date fades to ink, the "+" rotates 45°. Cursor is a pointer.
- Accordion open:
  - Height animates to auto (520ms) and the "+" rotates into "×".
  - Panel contents stagger in: meta, then summary (fade + 8px up), then tiles (each tile's content rises from behind a mask, 50ms stagger), then the two columns, then chips (20ms stagger).
- Accordion close: contents fade out together quickly, then the height collapses.
- Opening one row closes any other open row (unless "Expand all" is on).
- If the opened row's header is off-screen, smooth-scroll it into view with an offset.
- Scroll reveals (once, at 30% visible): Stack and footer fade up 16px. The footer's "Let's talk →" arrow nudges 4px right on hover.
- Status dot: a slow, subtle pulse ring (2.4s).
- prefers-reduced-motion: no transforms or stagger, just fast opacity fades, and the accordion opens instantly.
- No bouncy springs, parallax, scroll-jacking or custom cursors.

## Product-grade requirements
- Accessibility (WCAG 2.2 AA):
  - Each row header is a real `<button>` with aria-expanded and aria-controls; the panel is a region labelled by its header.
  - Keyboard: Enter/Space toggles, Up/Down moves between rows, Home/End jumps to first/last.
  - Visible focus ring (2px accent, 3px offset), a skip link, semantic landmarks, and AA contrast everywhere.
- Deep linking: each row has a slug (#echomark, #wwu, #huang-lab, #mrrp-lab, #ieee-smc, #icpc, #verdict, #snag, #crowdvision). Opening a row updates the URL hash without jumping. Loading a URL with a hash opens that row and scrolls to it.
- Responsive and tested at 375 / 768 / 1024 / 1440:
  - On mobile, the date wraps under the title, tiles go 2×2, the two-column area stacks, and the top bar collapses to the name plus the status dot.
  - Touch targets are at least 44px.
- Performance: Lighthouse 95+ on all four categories. Preconnect to Google Fonts with font-display: swap, no layout shift on font load, and no heavy libraries beyond Framer Motion.
- SEO and sharing:
  - Title: "Israel Avendano Jr — Software Engineer"
  - Meta description from the tagline, canonical URL, robots.txt and sitemap.
  - JSON-LD Person schema (name, jobTitle "Software Engineer", worksFor "EchoMark", alumniOf "Western Washington University", sameAs LinkedIn/GitHub).
  - A 1200×630 Open Graph image matching the hero (white background, the name in Space Grotesk, accent period).
  - An "IA" monogram favicon.
- Print stylesheet: expands every row, hides motion and buttons, and prints cleanly as a one- to two-page résumé.
- A 404 page in the same style ("Not in the index." with a link home).
- Links:
  - Email: israelavendanojr@gmail.com
  - LinkedIn: https://linkedin.com/in/israelavendanojr
  - GitHub: https://github.com/israelavendanojr
  - Do not show a phone number.

## Done means
It looks identical to the reference when nothing is moving, every row opens to a high-level overview in the EchoMark style, the motion feels calm and expensive, and it passes the accessibility, responsive and performance checks above.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/40616007-a637-4f7f-aade-cfc15f8f0895).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
