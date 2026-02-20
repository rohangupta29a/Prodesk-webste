# Public Directory

The `public` directory is at the root of your project. It is intended for static assets like images, fonts, and icons.

## How to use your images:

1. **Upload your files:** Place your image files directly into this `public/` folder.
2. **Naming:** Ensure your files are named exactly as referenced in `src/lib/placeholder-images.json`.
   - For the hero image: `hero-bg.jpg`
   - For the logo: `app-logo.png`
3. **Usage:** In your code, these are served from the root. For example, `src="/hero-bg.jpg"` will correctly display the image located at `public/hero-bg.jpg`.
