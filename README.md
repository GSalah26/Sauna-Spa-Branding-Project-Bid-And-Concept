# WELLNESS BALANCE Brand Presentation

Luxury visual identity concept and editable frontend files for a sauna, spa, steam rooms, Moroccan bath, and sports equipment company.

## How to Open Locally

Open either file directly in your browser:

- `index.html` for the landing page and brand presentation
- `company-profile.html` for the company profile document

No build step is required. The project is plain HTML, CSS, and JavaScript.

## File Structure

```text
/
├── index.html
├── company-profile.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   ├── images/
│   │   ├── logo-placeholder.png
│   │   ├── sauna-room.jpg
│   │   ├── wood-sauna-interior.jpg
│   │   ├── spa-interior.jpg
│   │   ├── steam-room.jpg
│   │   ├── moroccan-bath.jpg
│   │   ├── project-detail.jpg
│   │   └── equipment.jpg
│   └── docs/
│       └── README.md
└── README.md
```

## Replace Logo, Images, and Text

Logo:

- Replace the `WB` monogram in the HTML with your final logo image or SVG.
- If using an image, place it in `assets/images/` and update the `.brand` markup in both HTML files.
- Keep the logo clear space generous so it still feels premium.

Images:

- Replace files inside `assets/images/` with real project photos or renders.
- Keep the same filenames if you want the pages to update automatically.
- Recommended image sizes: 1600px wide for hero/gallery images and 1080px square for social mockup imagery.

Text:

- Update brand name, phone number, email, location, service details, and Arabic copy directly in `index.html` and `company-profile.html`.
- Search for placeholder values such as `+20 000 000 0000`, `info@wellnessbalance.example`, and `WELLNESS BALANCE`.

## Export Company Profile to PDF

1. Open `company-profile.html` in Chrome, Edge, or another modern browser.
2. Press `Ctrl + P`.
3. Choose `Save as PDF`.
4. Use A4 paper size.
5. Enable background graphics so the luxury colors, images, and patterns are included.
6. Save the PDF.

The profile page includes print-friendly CSS for cleaner PDF export.

## Customization Notes

- Main brand colors are stored as CSS variables at the top of `assets/css/style.css`.
- The layout is responsive and includes RTL/LTR direction support through the header toggle.
- The hexagon pattern and wood-inspired mood are generated with CSS so the design remains usable even before final photography is available.
- Typography is set with fallback stacks for Poppins, Montserrat, Cairo, and Tajawal. Install or import those fonts later if exact brand typography is required.
- The contact form is static. Connect it to a backend, email service, or WhatsApp link before using it as a live inquiry form.
