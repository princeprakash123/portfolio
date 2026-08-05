# Prince Prakash — Personal Portfolio

A modern, premium, fully responsive personal portfolio website built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** — no frameworks, no build tools required.

## 🎨 Design

- **Theme:** Dark background with a blue → purple gradient accent
- **Style:** Glassmorphism UI (frosted-glass cards, soft borders, blur)
- **Signature element:** A code-editor-style hero window framing the profile photo, with a terminal-style typing animation
- **Fonts:** [Poppins](https://fonts.google.com/specimen/Poppins) (display/body) + [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (code/terminal accents)
- **Icons:** [Font Awesome 6](https://fontawesome.com/)

## 📁 Folder Structure

```
portfolio/
│── index.html
│
├── css/
│   ├── style.css         # Base theme, layout, components, glassmorphism
│   ├── responsive.css    # Tablet / mobile / small-mobile breakpoints
│   └── animations.css    # Loader, scroll-reveal, keyframes, hover FX
│
├── js/
│   ├── script.js         # Preloader, mobile menu, contact form, footer year
│   ├── typing.js         # Hero terminal typing/erasing animation
│   └── scroll.js         # Sticky navbar, active link, reveal on scroll,
│                          # animated skill bars, back-to-top, smooth scroll
│
├── images/
│   ├── profile.jpg        # Replace with your real photo (500x500 recommended)
│   ├── hero-bg.jpg        # Optional ambient background image
│   ├── project1.png       # BIT Notes Portal screenshot
│   ├── project2.png       # Placeholder — swap for your next project
│   ├── project3.png       # Placeholder — swap for your next project
│   └── favicon.ico        # Browser tab icon
│
├── assets/
│   └── resume.pdf          # Replace with your real resume
│
└── README.md
```

## 🧩 Sections Included

1. **Sticky Navbar** — transparent → glass on scroll, active-link highlighting, mobile hamburger menu
2. **Hero** — typing animation, status badge, CTA buttons, social links, code-window visual
3. **About** — bio, quick-info grid (phone/email/location/status), language proficiency bars
4. **Skills** — animated progress bars (HTML5, CSS3, JavaScript, PHP, MySQL, Java) + skill tag cloud
5. **Education Timeline** — BIT, +2 Science, SEE
6. **Projects** — BIT Notes Portal (full feature list) + two placeholder project slots
7. **Contact** — contact details + working front-end form (shows a confirmation message)
8. **Footer** — logo, credit line, copyright with auto-updating year
9. **Back to Top** button
10. **Page Loader** with animated progress bar

## 🖼️ Replacing Placeholders

- `images/profile.jpg` → your photo (square, ~500×500px)
- `images/project1.png`, `project2.png`, `project3.png` → real project screenshots (recommended 800×500px, 16:10)
- `images/favicon.ico` → your own favicon
- `assets/resume.pdf` → your actual resume/CV
- If any image fails to load, the site automatically falls back to a styled placeholder graphic — the layout never breaks.

## ✏️ Editing Content

All personal information (name, contact details, education, skills, and project copy) lives directly in `index.html`. Update the text there — no build step or compilation needed.

To change the phrases in the hero typing animation, edit the `phrases` array at the top of `js/typing.js`.

## 🚀 Running Locally

Just open `index.html` in any modern browser — no server or dependencies required. For the smoothest experience (and to avoid any local file-loading restrictions in some browsers), you can also serve it with a simple local server, e.g.:

```bash
# Python 3
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

## 📱 Responsiveness

Fully responsive across:
- **Desktop** (1024px+)
- **Tablet** (≤1024px)
- **Mobile** (≤768px)
- **Small mobile** (≤480px)

`prefers-reduced-motion` is respected — animations are minimized for users who have that OS-level preference enabled.

## 🔧 Tech Stack

- HTML5 (semantic markup)
- CSS3 (custom properties, Grid, Flexbox, backdrop-filter)
- Vanilla JavaScript (no frameworks/libraries)
- Font Awesome 6 (icons, via CDN)
- Google Fonts (Poppins + JetBrains Mono, via CDN)

---

Built with ❤️ by **Prince Prakash**.
