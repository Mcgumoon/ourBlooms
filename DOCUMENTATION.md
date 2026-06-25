# Our Blooms (ourblooms) — Project Documentation


This document describes the structure of the repository so another AI agent can quickly understand the app’s architecture, routing, components, data flows, and styling approach.

---

## 1) Project overview

- **App type:** React SPA (Create React App)
- **Routing:** `react-router-dom`
- **Styling:** Tailwind CSS (with `src/index.css` + generated `src/output.css` and `tailwind.config.js`)
- **Animations:** `framer-motion`
- **UI pattern:** Pages are composed from reusable section components (Hero, Footer, Services listings, Gallery, etc.).

---

## 2) Entry points & app wiring

### `src/index.js`
Bootstraps React and renders `<App />`.

### `src/App.jsx`
Defines the router + top-level route layout.

- Uses `<BrowserRouter>`
- Uses nested routes with a shared `Layout` route wrapper:

| Path | Page component |
|---|---|
| `/` | `Home` |
| `/about` | `AboutUs` |
| `/contact` | `Contact` |
| `/gallery` | `Gallery` |

### `src/Layout.jsx`
Provides the global page chrome:

- `<NavBar />` (fixed)
- `<Outlet />` (renders the active route)
- `<Footer />`

---

## 3) Repository structure (high level)

- `public/`
  - CRA public assets and `index.html`
- `src/`
  - `components/` — reusable UI building blocks
  - `content/` — route-level page components
  - `data/` — data arrays used by components
  - `index.css`, `App.css`, `output.css` — styling
  - `App.jsx`, `Layout.jsx` — routing composition

---

## 4) Routing → Page composition map

### `src/content/index.js`
Exports route components:
- `Home`
- `AboutUs`
- `Contact`
- `Gallery`

### `src/content/Home.jsx`
Composes the home page:
- `<Hero />`
- `<MiniContent />`
- `<Listings />`

### `src/content/AboutUs.jsx`
About page content using image cards and motion sections:
- Title + story paragraphs
- Multiple `<Cards />` sections with images from `src/images/*`
- CTA button linking to `/contact`

### `src/content/Gallery.jsx`
Gallery page structure:
- Page heading
- Seasonal arrangements list (via `<GalleryArrangements />`)
- Services list (via `<ListingServices />`)
- `<WorkWithUs />`

### `src/content/Contact.jsx`
Contact page:
- Intro text + contact details
- `<ContactForm />`

---

## 5) Components documentation

### Layout / navigation

#### `src/components/NavBar.jsx`
- Fixed top navigation bar (`position: fixed`)
- **Desktop menu:** links to `/`, `/gallery`, `/about`, `/contact`
- **Mobile menu:** hamburger toggles a slide-down `<ul>`
- State: `isMenuOpen` controls the mobile menu visibility

#### `src/components/Footer.jsx`
- Visual footer with a background image and overlay text
- Uses `<img>` with an image from `src/images/flower.jpg`

---

### Hero / marketing sections

#### `src/components/Hero.jsx`
- Displays “Our Blooms” heading
- Displays a hero image (`src/images/flower.jpg`)
- Has a “New / 10% Off Your First Order” circular badge positioned over the image

#### `src/components/MiniContent.jsx`
- Section with “Who we are” heading + CTA button to `/about`
- Displays `<LoopingCarousel />`
- “What we do” heading + supporting text
- Uses `framer-motion` for scroll/visibility entrance animations

#### `src/components/WorkWithUs.jsx`
- Full-height section with CTA to `/about`
- Animated entrance via `framer-motion`

---

### Cards & media

#### `src/components/Cards.jsx`
Reusable image card.

**Props:**
- `image` (string)
- `alt` (string)
- `className` (optional string; default `''`)

Renders:
- A `div` sized by Tailwind classes (default `w-64 h-64`)
- An `img` with `object-cover`

Used by:
- Carousel cards
- Gallery card lists
- About page image cards
- Services cards

---

### Carousel

#### `src/components/LoopingCarousel.jsx`
- Imports a list of 5 flower images
- Builds a duplicated list: `[...flower, ...flower]`
- Renders an `ul` within a container that uses CSS animation class `.animate-slide`

Key behavior:
- Each card is wrapped in a `li` with fixed `w-64`
- The wrapper has `overflow-x-hidden` to simulate continuous movement

---

### Listings & services

#### `src/components/Listings.jsx`
Home page section that shows:
- `<ListingServices />`
- A large featured image card (`bloosoms.jpg`) in a motion wrapper
- `<WorkWithUs />`

#### `src/components/ListingServices.jsx`
Renders a list of services from `src/data/ServiceCardsData.jsx`.

- Accepts prop `item = services` (defaulting to imported dataset)
- Uses `framer-motion` container reveal
- For each service:
  - service `id` shown as a heading
  - `<Cards image={service.src} alt={service.alt} />`
  - title and description shown below

---

### Gallery arrangements

#### `src/components/GalleryArrangements.jsx`
Renders seasonal arrangement cards.

- Imports `seasonal` from `src/data/SeasonalArrangements.jsx`
- Maps each `service` object to a card:
  - title
  - price (formatted as `${service.price}/Bunch`)
  - image via `<Cards />`

---

### Contact form

#### `src/components/ContactForm.jsx`
- Static form layout (currently does not show state handling / submission logic)
- Fields:
  - First Name (text)
  - Last Name (text)
  - Email (email)
  - Message (textarea)
- Submit button

---

### Scroll utility

#### `src/components/ScrollToTop.jsx`
- On route change (pathname change), scrolls to top unless a URL hash exists.

---

## 6) Data sources

### `src/data/ServiceCardsData.jsx`
An exported array of services used by `ListingServices`.

Each element contains (based on usage):
- `id` (number)
- `title` (string)
- `description` (string)
- `src` (imported image)
- `alt` (string)

### `src/data/SeasonalArrangements.jsx`
An exported array of seasonal arrangement products used by `GalleryArrangements`.

Each element contains:
- `id` (number)
- `title` (string)
- `price` (string)
- `src` (imported image)
- `alt` (string)

---

## 7) Styling & configuration

### Tailwind configuration: `tailwind.config.js`
- `content` globs include:
  - `public/index.html`
  - `src/**/*.{html,jsx,js}`
- Custom theme:
  - Font families:
    - `brand`: ["Qwitcher Grypen", "cursive"]
    - `dancing`: ["Dancing Script", "cursive"]
  - Font weight extension:
    - `extrabold`: 1000
  - Animations/keyframes:
    - `marquee` keyframes + `marquee` animation (not used directly by components shown)

- Custom theme:

### Tailwind generated + base CSS

#### `src/index.css`
- Loads Tailwind directives (`@tailwind base/components/utilities`)
- Adds the `@keyframes slide` animation and the `.animate-slide` class used by `LoopingCarousel`.

#### `src/output.css`
- Tailwind build output (generated). Not typically hand-edited.

#### `src/App.css`
- Minimal base styling (currently just `body { margin: 0; padding: 0; }`).

---

## 8) How the pages render (component tree)

### `/` (Home)
`App` → `Layout` → `Home`
- `Hero`
- `MiniContent`
  - `LoopingCarousel`
  - CTA link to `/about`
- `Listings`
  - `ListingServices`
  - Featured `<Cards />` image
  - `WorkWithUs`

### `/about`
`App` → `Layout` → `AboutUs`
- Title + story
- Owner image `<Cards />`
- Image grid of floral photos (`<Cards />`)
- Motion text sections
- CTA link to `/contact`

### `/contact`
`App` → `Layout` → `Contact`
- Contact intro + contact details
- `<ContactForm />`

### `/gallery`
`App` → `Layout` → `Gallery`
- Page heading
- Seasonal arrangements (`<GalleryArrangements />`)
- Services list (`<ListingServices />`)
- `WorkWithUs`

---

## 9) Quick developer commands
  - Font families:
From repo root:

- Start dev server:
  - `npm start`
- Run tests:
  - `npm test`
- Build production bundle:
  - `npm run build`

---

## 10) Notes / potential improvements (agent-readable)

- `ContactForm.jsx` is currently a presentational form (no controlled inputs / submit handler).
- `LoopingCarousel` duplicates the `flower` array for an infinite-scrolling effect but relies on a CSS keyframe named `slide`.
- The repository uses both `src/index.css` and Tailwind’s generated `src/output.css`; the HTML links to `src/output.css` in `public/index.html`.

