# 🎙️ Animal Planet – Wildlife Podcast App

A fully responsive React podcast page built for **Task 1** of the pre-placement assignment.

---

## 📁 Project Structure

```
podcast-app/
├── public/
│   └── index.html              # Root HTML template
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Fixed responsive navigation
│   │   ├── Navbar.css
│   │   ├── Hero.jsx             # Hero banner with headphones visual
│   │   ├── Hero.css
│   │   ├── PodcastGrid.jsx      # Podcast listing with search & filter
│   │   ├── PodcastGrid.css
│   │   ├── PodcastCard.jsx      # Individual podcast card
│   │   ├── PodcastCard.css
│   │   ├── Footer.jsx           # 4-column footer
│   │   └── Footer.css
│   ├── data/
│   │   └── podcasts.json        # All 9 podcast entries (data source)
│   ├── App.js                   # Root component
│   ├── App.css                  # Global styles
│   └── index.js                 # React entry point
└── package.json
```

---

## 🚀 How to Run

### Prerequisites
- Node.js >= 16.x
- npm >= 8.x

### Steps

```bash
# 1. Navigate into the project
cd podcast-app

# 2. Install dependencies
npm install

# 3. Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

---

## 📦 Dependencies

| Package | Version | Purpose |
|---|---|---|
| `react` | ^18.2.0 | Core UI library |
| `react-dom` | ^18.2.0 | DOM rendering |
| `react-scripts` | 5.0.1 | CRA build tooling |

**External Resources (CDN):**
- Google Fonts – Poppins (loaded via CSS @import)
- Unsplash (wildlife images via URL)

---

## ✨ Additional Features Added

Beyond the prototype requirements, the following extra features were implemented:

| Feature | Description |
|---|---|
| 🔍 **Search Bar** | Real-time search filtering by title and description |
| 🏷️ **Category Filter Tabs** | Filter podcasts by category (Wellbeing, Gardening, Conservation, etc.) |
| ▶️ **Play/Pause Toggle** | Interactive play button on each card (with visual state change) |
| ♥ **Like Button** | Heart toggle button on each card image |
| 📊 **Results Count** | Shows "Showing X of Y podcasts" dynamically |
| ⏬ **Load More / Show Less** | Paginated reveal of cards instead of showing all at once |
| 🌊 **Hero Wave Transition** | Smooth SVG wave between hero and content section |
| 🟢 **Floating Badges** | Animated info badges on hero image |
| 📱 **Fully Responsive** | Adapts from mobile (1-col) → tablet (2-col) → desktop (3-col) |
| 🍔 **Mobile Hamburger Menu** | Animated sidebar nav for mobile screens |
| 🎞️ **Card Animations** | Staggered card reveal animation on load |
| 🖱️ **Hover Effects** | Card lift, image zoom, overlay play button on hover |
| 🌿 **Custom Scrollbar** | Styled green scrollbar matching the brand |

---

## 🎨 Design Decisions

- **Font:** Poppins (as specified in content file)
- **Primary Color:** `#6abf40` (Animal Planet green)
- **Layout:** CSS Grid for podcast cards, Flexbox for navbar and hero
- **Data Source:** All podcast data comes from `src/data/podcasts.json`
- **No external state library** – managed entirely with React `useState` and `useMemo`

---

*Built with ❤️ for Animal Planet Pre-Placement Task 1*
