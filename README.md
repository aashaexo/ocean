# Ocean - App Tokenization Platform

A modern web platform for turning apps into companies with tokens. Built with Next.js 14, Tailwind CSS, and Framer Motion.

## Features

- 🎨 Beautiful dark UI with deep blue accents
- 📱 Fully responsive design (mobile, tablet, desktop)
- ⚡ Smooth animations with Framer Motion
- 🔍 Search and filter apps by category
- 📊 Featured apps horizontal scroll
- 💰 Token information display with price changes
- 🎯 Category filtering (gaming, AI, utility, social, DeFi, NFT)

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (animations)
- **Lucide React** (icons)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Color Palette

- Background: `#000000` (Pure black)
- Cards: `#08080c` (Very dark)
- Borders: `#0d0d14` (Dark)
- Main Blue: `#020486`
- Bright Blue: `#4a4eff`
- White: `#ffffff`
- Gray: `#a0a0a0`
- Dark Gray: `#606060`
- Green (up): `#00ff88`
- Red (down): `#ff3333`

## Fonts

- **Inter** - Regular text
- **JetBrains Mono** - Numbers, prices, token symbols

## Project Structure

```
/app
  page.tsx           # Main explore page
  layout.tsx         # Root layout with fonts
  globals.css        # Global styles and colors

/components
  Navbar.tsx         # Top navigation bar
  AnnouncementBar.tsx # Dismissible announcement banner
  FeaturedApps.tsx   # Horizontal scroll featured section
  FilterBar.tsx      # Tabs, search, filters
  AppCard.tsx        # Individual app card component
  AppGrid.tsx        # Grid layout for app cards
  CategoryPill.tsx   # Category filter button
  SortDropdown.tsx   # Sort dropdown menu
  Badge.tsx          # Badge component (NEW, FEATURED, IPO)

/lib
  mock-data.ts       # Mock app data
  utils.ts           # Helper functions
```

## Components

### AppCard
Displays app information including:
- Logo and badges
- Name and description
- Builder address/ENS
- Engagement stats (likes, users)
- Token information (symbol, market cap, volume, change %)
- Social links

### FeaturedApps
Horizontal scrolling section showcasing featured apps with larger cards.

### FilterBar
- Tab switching (projects/apps)
- Search functionality
- Sort dropdown (what's hot, newest, top treasury, etc.)
- Category pills for filtering

## License

MIT
