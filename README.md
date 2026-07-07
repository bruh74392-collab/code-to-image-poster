# 💻 Code-to-Image Poster

> Turn your code snippets into beautiful, high-resolution shareable vector screenshots with custom padding, gradients, and themes.

**Code-to-Image Poster** is a zero-dependency, pure client-side utility designed to format source code snippets into gorgeous social media images. Choose visual editor themes (Dracula, One Dark, Monokai), select padding and shadow values, set background gradients, and export your designs as high-resolution PNGs locally.

---

## ⭐ Why Star This Project?
If you're using this tool to share screenshots of your code on X/Twitter, LinkedIn, or in blogs, **please give it a star!** Your star helps keep the repository active and supports future templates.

---

## ✨ Features

- 🎨 **Visual Themes**: Toggle editor mock themes (Dracula, One Dark, Monokai, and GitHub Light) instantly.
- 🌈 **Gradient Backgrounds**: Customize linear backgrounds with dual color pickers.
- 📐 **Adjustable Spacing**: Use slider controls to modify canvas padding, corner radius, and window box-shadow depth.
- 🏷️ **Editable Filename**: Type custom file names in the mock window header (e.g. `index.js`, `Server.java`).
- 🔘 **macOS Dots**: Toggle Mac-style red, yellow, and green window buttons on or off.
- 💾 **High-Res Canvas Export**: Renders your custom highlighted token code lines to a hidden canvas, producing a crystal-clear 1200x800 PNG download.
- 🔒 **100% Client-Side**: No logins, no cookies, and no database requests. Your code snippet stays strictly in your browser.

---

## 🚀 Quick Start (Run Locally)

Since Code-to-Image Poster is a static single-page app, you can run it locally in seconds:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/bruh74392-collab/code-to-image-poster.git
   cd code-to-image-poster
   ```

2. **Open in browser**:
   Simply open `index.html` directly in your browser:
   ```bash
   # On macOS
   open index.html
   
   # On Linux
   xdg-open index.html
   ```

3. **Or run with a local server (Optional)**:
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000`.

---

## 🛠️ Built With

- **HTML5 Canvas 2D Context API**: Core rendering logic for layout draws and custom string measurements.
- **Vanilla ES6+ JavaScript**: Client-side UI input listeners and code-line tokenizers.

---

## 📄 License

MIT License. Feel free to modify and share!
