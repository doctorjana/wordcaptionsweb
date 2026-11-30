# CutoutFlow Landing Website

A very minimalistic, modern, high-performance showcase website for **CutoutFlow** (100% On-Device AI Background Remover).

## Features
- **Minimalist Aesthetic**: Inspired by Linear, Vercel, and Apple design systems (deep slate background, crisp typography, subtle glow accents).
- **Interactive Before/After Slider**: Pure vanilla JS comparison slider with mouse and touch drag support.
- **Main Call to Action**: Direct link to the official Google Play Store page:
  `https://play.google.com/store/apps/details?id=com.cooldude.cutoutflow`
- **Zero External Dependencies**: Pure semantic HTML5, modern CSS3, and vanilla JavaScript.
- **Mobile Responsive**: Fully optimized for mobile screens, tablets, and desktop displays.

## Directory Structure
```
CutOutFlowWebsite/
├── index.html        # Main landing page
├── style.css         # Minimalist stylesheet
├── script.js         # Interactive slider & UI animations
└── assets/           # App icon, sample backdrops & slider graphics
    ├── icon.png
    ├── slider_before.jpg
    ├── slider_after.png
    ├── taj_mahal.jpg
    ├── eiffel_tower.jpg
    ├── coffee_shop.jpg
    └── ...
```

## How to Preview Locally
You can open `index.html` directly in any web browser, or serve it using Python's built-in HTTP server:
```bash
cd D:\RemoveBackground\CutOutFlowWebsite
python -m http.server 8080
```
Then visit `http://localhost:8080` in your browser.
