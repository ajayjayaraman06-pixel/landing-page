# Developer Prompts Used in This Project

Targeted prompts used during development to keep documentation synced, enforce minimal code, catch edge cases, verify accessibility, and prepare deployment for the **Prodesk IT | Digital Growth Studio** landing page.

---

### 1. Continuous Project & Prompt Documentation
> `As we build and refine the application, keep Readme.md updated with what is inside the project and record these prompts in prompt.md.`

- **Purpose:** Keeps [Readme.md](Readme.md) aligned with every section, interaction, and file in the repository alongside this prompt log.

---

### 2. Enforcing Minimal Code Discipline (Ponytail Setup)
> `Install the ponytail skill globally and apply it across all sessions so code changes stay minimal, avoid unnecessary abstractions, and stick to platform/stdlib solutions.`

- **Purpose:** Keeps styling, JS interactions, and build tooling lean without over-engineering.

---

### 3. Full Codebase Read & Edge-Case Audit
> `Read every line of index.html, script.js, and style.css and identify all edge cases, broken behaviors, accessibility gaps, and unnecessary code.`

- **Edge cases surfaced:**
  - Sticky header overlapping `#about`, `#services`, and `#contact` headings during anchor scroll (`scroll-margin-top` needed).
  - Mobile nav drawer staying open on `Escape` key press or outside clicks.
  - Dark mode resetting on page reload and ignoring OS `prefers-color-scheme`.
  - Missing `<main>` landmark and decorative service icons announced by screen readers.

---

### 4. Tailwind CSS Migration & Dark-Mode Edge Cases
> `Convert the vanilla CSS in style.css to compiled Tailwind CSS while keeping document.body dark-mode toggling working, preserving focus-visible/reduced-motion rules, and avoiding CDN latency.`

- **Edge cases handled:**
  - Configured `@custom-variant dark (&:where(body.dark, body.dark *));` in `input.css` so toggling `dark` directly on `<body>` styles both `<body>` and all nested elements.
  - Replaced runtime CDN script with a minified `output.css` build (`@tailwindcss/cli`) so Performance stays at `100/100`.
  - Kept `:focus-visible` outlines and `prefers-reduced-motion` resets in `@layer base`.

---

### 5. Accessibility & macOS Dark-Mode Contrast Audit
> `My Lighthouse Accessibility score dropped to 95 and Best Practices to 96—check dark mode, contrast ratios, and console errors to identify what failed and bring all categories to 100.`

- **Edge cases caught:**
  - In OS Dark Mode (`prefers-color-scheme: dark`), the navbar `ProdeskIT.` accent (`#6854e8` on `#22223a`) dropped to `2.96:1` contrast (fixed with `dark:text-[#a99cff]` → `6.54:1`).
  - Footer social links (`in`, `ig`) failed `label-content-name-mismatch` against `aria-label` (replaced with inline SVGs + `aria-hidden="true"`).
  - Missing favicon caused a `/favicon.ico` `404` console error (fixed with an inline SVG favicon).

---

### 6. Local Server & Deployment Verification
> `Diagnose why Live Server throws ENOTDIR on index.html/ and verify the cleanest Netlify build and publish settings for a static site with compiled Tailwind CSS.`

- **Outcome:** Confirmed `ENOTDIR` came from a trailing `/` in the browser URL (`index.html/`), and documented Netlify settings (`main` branch, `.` publish directory, optional `npm run build`).
