# Otrinee® Corporate Portfolio

A responsive corporate portfolio website for Otrinee®, built with React, JavaScript, Vite and Tailwind CSS. The interface uses custom CSS and SVG illustrations; it does not depend on a component library or backend.

## Features

- Responsive corporate landing page with mobile navigation and smooth in-page links.
- Sections for the company overview, research, capabilities, solutions, certifications, recognition, market reach, commitment and contact.
- Interactive product filters covering 12 product categories.
- Custom CSS/SVG visuals and responsive product cards.
- Contact enquiry form with required-field validation and a browser-only confirmation. **The form does not transmit or store submitted information.**
- Reduced-motion support for visitors who prefer less animation.

## Tech stack

- React 18
- JavaScript (ES modules)
- Vite 6
- Tailwind CSS 3
- PostCSS and Autoprefixer

## Requirements

- Node.js 18 or newer
- npm

## Installation and development

From the project directory, install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal.

## Production build

Build the static site into `dist/`:

```bash
npm run build
```

To serve and inspect the production build locally:

```bash
npm run preview
```

## Project structure

```text
.
├── index.html                 # HTML entry point and page metadata
├── package.json               # Dependencies and npm scripts
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind content paths and theme
├── postcss.config.js          # Tailwind and Autoprefixer
└── src/
    ├── main.jsx                # React application entry point
    ├── App.jsx                 # Page sections and application state
    ├── index.css               # Tailwind directives and custom responsive styles
    ├── components/
    │   ├── Header.jsx          # Responsive site navigation
    │   ├── Icons.jsx           # Small inline SVG icon set
    │   └── ProductCard.jsx     # Reusable product card and illustration
    └── data/
        └── products.js         # Product catalogue and filter categories
```

## Product categories

The portfolio presents specialized power supplies; HEPA and medical-grade filters; air detoxification; purifiers, smoke neutralizers and sterilizers; ionizers; air and water ozonizers; air scenting machines; oxygen generation systems; water treatment, composting and recycled textiles; PLC automation and customized electronics; rail and metro components; and STP gas and odour scrubbers.

## Notes

- This is a frontend-only project. It has no API, backend, database or form submission service.
- The contact form displays a local confirmation only. Do not enter sensitive information.
- Google Fonts are loaded from Google Fonts when an internet connection is available; system sans-serif fonts provide a fallback.
