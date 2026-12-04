<div align="center">

# 🎨 WonderSVG

**15,300+ free SVG logos for apps, developer tools and tech brands.**

Search, filter by category, copy ready-to-use code or download the SVG in one click.

[![SVG](https://img.shields.io/badge/logos-15%2C300%2B-573AFC)](#-about)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](#-tech-stack)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](#-tech-stack)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](#-tech-stack)
[![Free](https://img.shields.io/badge/price-free-22c55e)](#-about)

### 🔗 [Browse the logos](https://svg.wondermayank.in/)

</div>

---

## 📖 About

**WonderSVG** is a free, searchable library of more than **15,300 high-quality SVG logos** for developer tools, popular apps and tech brands. Use it when you need a crisp brand logo for a website, README, dashboard, portfolio or presentation.

It is built by [Mayank (Wondermayank)](https://wondermayank.in) as part of the **Thunder** family of free tools.

## ✨ Features

- 🔎 **Instant search** across 15,300+ logos (try `react`, `stripe`, `figma`)
- 🗂️ **Category filters** with logo counts, plus alphabetical sorting
- 🔷 **Type filter:** show All, Icons only, or Wordmarks only
- 🧱 **Grid and list views**, with pagination for fast browsing
- 📋 **Copy menu:** copy a logo in different formats, including React code
- ⬇️ **One-click SVG download**
- 🖼️ **SVG Viewer:** a page to preview SVG files
- ✏️ **SVG Maker:** a page to create and edit SVGs
- 🌗 **Light and dark mode** (remembers your choice)
- 📱 Responsive layout
- 🆓 Free, no signup

## 🚀 v2 Update

### `vector.html` — Pro Logo Image Vectorizer (v2)
- **Color Modes & Suggested Palettes:** `Color`, `Grayscale`, and `B&W (Otsu)` modes with auto-extracted `2 / 4 / 8 / 16` dominant color palette chips.
- **Layer Types & Output Controls:** `Stack`, `Cutout` (non-overlapping), and `Stroke` (outline-only) modes, **Sharp Corners** toggle, and optional **Solid SVG Background**.
- **Interactive Raster Pre-Editor (`Edit Raster`):** Clean up images before vectorizing using **Bucket Fill** (with tolerance), **Brush**, **Eraser**, **Eyedropper**, and **Undo/Redo**.
- **Synchronized Pan & Wheel-Zoom:** Drag-to-pan and mouse-wheel zoom (`0.5x`–`8x`) synced across `Split`, `Side by Side`, and `SVG Only` views, plus a live progress overlay.
- **EPS Vector Export:** Export traced vector paths as `.eps` alongside SVG, 4K PNG, React JSX, Vue SFC, and Data URI.

### `unlimited-svg.html` — WonderSVG Converter AI (New)
- **Local Model Caching Popup:** Prompts on first launch to download and cache the local browser model bundle with a live progress bar, percentage, and MB downloaded counter.
- **2048 × 2048 Input Preprocessor:** Automatically flattens alpha transparency onto white and pads to a `2048 × 2048` (or `1024 × 1024`) neutral-gray canvas.
- **Temperature Presets & Exports:** `0.0 Exact`, `0.2 CAD`, and `0.65 Scene` presets, `Split` / `Side by Side` / `2048×2048 Input` / `SVG Only` views, `Wireframe` mode, and SVG / 4K PNG / React JSX / Data URI exports.

## 🧭 Pages

| Page | What it does |
|------|--------------|
| `index.html` | **Explore:** the main logo explorer with search, filters and copy/download |
| `vector.html` | **Pro Logo Vectorizer (v2):** image-to-SVG tracer with raster pre-editor, palettes, pan/zoom, and EPS export |
| `unlimited-svg.html` | **WonderSVG Converter AI:** 2048×2048 browser converter with local model download & caching |
| `svg_viewer.html` | **SVG Viewer:** preview SVG files |
| `svg_maker.html` | **SVG Maker:** create and edit SVGs |

## 🚀 Getting started

### Use online

Open **https://svg.wondermayank.in/**, search for a brand, hover over a logo and choose **copy** or **download**.

### Run locally

No framework is needed. It is a static site.

```bash
# 1. Clone the repository
git clone https://github.com/wondermayank/logos.git

# 2. Go into the folder
cd logos

# 3. Serve it with any static server
python -m http.server 8000
```

Then open `http://localhost:8000`.

## 📂 Project structure

```
logos/
├── assets/            # Site assets (favicon, clay-shell, imagetracer)
├── categories/        # Category data
├── logos/             # The SVG logo files
├── build.js           # Build script for the logo data
├── index.html         # Explorer
├── vector.html        # Pro Logo Vectorizer (v2)
├── unlimited-svg.html # WonderSVG Converter AI
├── svg_viewer.html    # SVG Viewer
├── svg_maker.html     # SVG Maker
└── .gitattributes
```

## 🛠️ Tech stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, light/dark themes) |
| Logic | Vanilla JavaScript |
| Data build | Node.js (`build.js`) |
| Font | [Inter](https://fonts.google.com/specimen/Inter) |

## ⚖️ Trademark notice

All logos are trademarks of their respective owners. They are provided for convenience only. **Please check each brand's guidelines before using a logo.** This project does not claim ownership of any logo and is not affiliated with or endorsed by any of the brands shown.

## 🤝 Contributing

Want a logo added or fixed?

- 📩 **Request a logo** or **contribute one** by emailing [contact@wondermayank.indevs.in](mailto:contact@wondermayank.indevs.in)
- Or open a Pull Request:
  1. Fork this repository
  2. Add your SVG to the right place in `logos/`
  3. Commit your changes: `git commit -m "Add <brand> logo"`
  4. Push the branch and open a Pull Request

Please use clean, optimised SVGs with no embedded raster images.

## 📬 Contact

- 🌐 Website: [wondermayank.in](https://wondermayank.in)
- 📧 Email: contact@wondermayank.indevs.in
- 🐙 GitHub: [@wondermayank](https://github.com/wondermayank)
- 📸 Instagram: [@wondermayank](https://instagram.com/wondermayank)
- 🐦 X / Twitter: [@wonder_mayank](https://x.com/wonder_mayank)

## 📄 License

The site code is free to use for learning and personal projects. Logos remain the property of their respective trademark owners (see the notice above). Please give credit to **Wondermayank** if you reuse the explorer.

---

<div align="center">

Made with ❤️ in India by **Wondermayank** · Part of **Thunder**

</div>
