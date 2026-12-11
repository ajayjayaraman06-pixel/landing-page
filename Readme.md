# Prodesk IT | Digital Growth Studio

A single-page static website for **Prodesk IT**, a digital growth studio. It is built with HTML (`index.html`), compiled Tailwind CSS v4 (`input.css` → `output.css`), and vanilla JavaScript (`script.js`), with no backend or database.

## Screenshots

### Desktop (Light Mode)
![Desktop Light Mode](screenshots/desktop-light.png)

### Desktop (Dark Mode)
![Desktop Dark Mode](screenshots/desktop-dark.png)

### Mobile View
![Mobile View](screenshots/mobile.png)

---

## What Is Inside the Application

### 1. Navigation Bar (`<header>`)
- **Sticky frosted-glass bar:** Stays fixed at the top of the screen while scrolling with a blurred translucent background (`backdrop-blur-md`).
- **Brand logo:** Displays `ProdeskIT.` on the left.
- **Navigation links:** `Home` (`#home`), `About` (`#about`), `Services` (`#services`), and `Contact` (`#contact`) aligned to the right on desktop (`>= 769px`) and collapsed into a toggleable vertical menu on mobile (`<= 768px`).
- **Theme toggle button (`#themeButton`):** Switches between light (`🌙`) and dark (`☀️`) mode.
- **Mobile menu button (`#menuButton`):** Hamburger button (`☰`) shown on mobile screens to open and close the navigation menu.

### 2. Main Page Content (`<main>`)
- **Hero Section (`#home`):**
  - Eyebrow label: `WELCOME TO PRODESK IT`
  - Headline: `We Build Digital Experiences.`
  - Short intro paragraph and a `Get Started →` button linking down to `#contact` (turns orange with dark text and lifts slightly on hover).
- **About Section (`#about`):**
  - Eyebrow label: `WHO WE ARE`
  - Heading: `Turning Ideas Into Digital Growth`
  - Summary explaining Prodesk IT's focus on modern websites, SEO, and creative marketing.
- **Services Section (`#services`):**
  - Eyebrow label: `WHAT WE DO`
  - Heading: `Our Services`
  - 3-column responsive card grid (`1` column on mobile, `3` columns on desktop) with hover lift and shadow effects:
    1. **SEO Optimization** (`⌕`) — search visibility and customer reach.
    2. **Web Development** (`⌘`) — responsive, user-friendly websites.
    3. **Digital Marketing** (`↗`) — creative campaigns and digital strategies.
- **Contact Section (`#contact`):**
  - Eyebrow label: `LET'S CONNECT`
  - Heading: `Ready to Grow Your Business?`
  - `Contact Us →` button that opens the visitor's email client to `mailto:ajayshankarr09@gmail.com`.

### 3. Footer (`<footer>`)
- Displays `ProdeskIT.`, copyright text (`© 2026 Prodesk IT. All Rights Reserved.`), and three circular social icon links (`LinkedIn`, `Instagram`, `Facebook` using inline SVGs; currently linked to the platform homepages as placeholders).

### 4. Interactive Behavior (`script.js`)
- **Mobile Menu Controller:**
  - Clicking `#menuButton` toggles the `.active` class on `#navLinks` and updates `aria-expanded`.
  - Automatically closes the menu when a nav link is clicked, when the `Escape` key is pressed (returning focus to `#menuButton`), or when clicking outside `<header>`.
- **Dark / Light Theme Controller:**
  - Toggles the `dark` class directly on `document.body` (`<body>`).
  - Updates `#themeButton`'s icon (`🌙` / `☀️`) and `aria-label`.
  - Saves the chosen theme in `localStorage` (`"theme"`), and falls back to the user's OS `prefers-color-scheme: dark` setting on first visit.

### 5. Styling & Accessibility (`input.css` + `output.css`)
- **Tailwind CSS v4:** Uses custom theme colors (`primary: #6854e8`, `secondary: #ff9b54`, `dark: #202039`, `light: #f7f7fc`, `muted: #66667a`) and `@custom-variant dark (&:where(body.dark, body.dark *));`.
- **Sticky scroll clearance:** `section { scroll-margin-top: 5rem; }` prevents the sticky navbar from covering section headings on `#about`, `#services`, and `#contact` jumps.
- **Accessibility & Motion:** `<main>` landmark, `aria-hidden="true"` on decorative icons, `:focus-visible` orange outlines on links/buttons, and `prefers-reduced-motion` support.

---

## Files in This Repository

| File / Folder | Purpose |
| :--- | :--- |
| `index.html` | Main HTML page structure, content, SVG social icons, inline SVG favicon, and Tailwind classes |
| `script.js` | Vanilla JS for mobile menu toggling and `<body>` dark-mode switching/persistence |
| `input.css` | Tailwind CSS v4 source file with `@theme` colors, `body.dark` variant, and base CSS rules |
| `output.css` | Compiled, minified CSS loaded by `index.html` |
| `package.json` | Defines `npm run build` and `npm run watch` using `@tailwindcss/cli` |
| `package-lock.json` | Locked npm dependency tree for `@tailwindcss/cli` and `tailwindcss` |
| `.gitignore` | Ignores `node_modules/` |
| `Readme.md` | Application documentation (this file) |
| `prompt.md` | Developer workflow prompts used across the project |
| `screenshots/` | Rendered desktop (light/dark) and mobile screenshots |
| `.vscode/` | Local VS Code Live Server and Chrome launch settings |

---

## Running & Building Locally

```bash
npm install      # Install Tailwind CSS CLI dev dependencies
npm run build    # Compile minified output.css from input.css and index.html
npm run watch    # Automatically rebuild output.css while editing
```

Open `index.html` through a static server (such as VS Code Live Server) in your browser.

## Deploying on Netlify

- **Branch to deploy:** `main`
- **Build command:** Leave blank (since `output.css` is already committed) or run `npm run build`
- **Publish directory:** `.`
