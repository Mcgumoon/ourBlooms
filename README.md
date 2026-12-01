# Our Blooms

A single-page React app for a flower shop marketing site.

**🔗 Live demo:** [our-blooms-shop.vercel.app](https://our-blooms-shop.vercel.app)

The app is organized around a small set of routes (Home, About, Contact, Gallery) and composes pages from reusable UI components (hero, cards, carousels, service listings, gallery grids, footer).

## What this project does

- **Home (`/`)**: hero + “Who we are” section + an auto-scrolling looping carousel + services preview.
- **About (`/about`)**: owner/story content with multiple image cards and animated sections.
- **Gallery (`/gallery`)**: seasonal arrangement listings + services list.
- **Contact (`/contact`)**: contact intro + a presentational contact form.

## Tech stack

- **React** (Create React App)
- **React Router** (`react-router-dom`) for client-side routing
- **Tailwind CSS** for styling (configured in `tailwind.config.js`)
- **Framer Motion** for scroll/enter animations

## Key repository files

- **Routing / composition**
  - `src/App.jsx` – defines routes
  - `src/Layout.jsx` – wraps pages with the shared `<NavBar />` and `<Footer />`
  - `src/content/*` – route-level page components

- **Reusable UI components**
  - `src/components/NavBar.jsx`
  - `src/components/Footer.jsx`
  - `src/components/Hero.jsx`
  - `src/components/LoopingCarousel.jsx`
  - `src/components/Cards.jsx`
  - `src/components/ListingServices.jsx`
  - `src/components/GalleryArrangements.jsx`
  - `src/components/ContactForm.jsx`

- **Data sources**
  - `src/data/ServiceCardsData.jsx`
  - `src/data/SeasonalArrangements.jsx`

- **Styling**
  - `src/index.css` – Tailwind directives + animation keyframes (includes the carousel slide animation)
  - `tailwind.config.js` – Tailwind theme configuration

## Documentation for AI agents

- `DOCUMENTATION.md` contains a detailed, AI-friendly walkthrough of the project structure and component/data relationships.

## Available scripts

From the project directory:

- `npm start` – run the app in development mode
- `npm test` – run tests
- `npm run build` – build for production

## Notes

- The UI uses a CSS keyframe (`slide`) applied by the `.animate-slide` class; the looping carousel component relies on this for its motion.
- The footer layout was tuned for small-screen responsiveness to avoid overflow.

