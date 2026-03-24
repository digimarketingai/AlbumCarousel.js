# AlbumCarousel.js

A zero-dependency, single-file image carousel with 6 transition effects, responsive design, touch/keyboard support, and auto-initialization — all from simple HTML attributes.

![slide](https://img.shields.io/badge/effect-slide-818cf8)
![fade](https://img.shields.io/badge/effect-fade-818cf8)
![zoom](https://img.shields.io/badge/effect-zoom-818cf8)
![flip](https://img.shields.io/badge/effect-flip-818cf8)
![cube](https://img.shields.io/badge/effect-cube-818cf8)
![cards](https://img.shields.io/badge/effect-cards-818cf8)

---

## Features

- **Zero dependencies** — one JS file, no CSS file needed
- **6 effects** — slide, fade, zoom, flip, cube, cards
- **Auto-responsive** — adapts to mobile, tablet, desktop automatically
- **Auto-injects** meta viewport, charset, layout — your HTML stays ultra-clean
- **Touch** swipe on mobile
- **Keyboard** arrow keys + Escape for fullscreen
- **Autoplay** with progress bar, pause on hover
- **Thumbnails, dots, arrows, counter, captions, fullscreen** — all toggleable
- **Accent color** theming
- **Aspect ratio** control
- **Auto-initializes** — no JS needed, just HTML attributes

---

## Quick Start

**1. Download `album-carousel.js` into your project folder.**

**2. Create your HTML:**

```html
<!DOCTYPE html>
<html>
<body>

  <div data-album-carousel data-effect="slide">
    <div data-src="photo1.jpg" data-caption="Title" data-subtitle="Description"></div>
    <div data-src="photo2.jpg" data-caption="Title" data-subtitle="Description"></div>
    <div data-src="photo3.jpg"></div>
  </div>

  <script src="album-carousel.js"></script>
</body>
</html>
