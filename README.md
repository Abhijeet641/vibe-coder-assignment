# Wobb — Influencer Discovery Dashboard

A production-grade influencer discovery platform built for the Wobb Frontend Assignment. Browse and shortlist top creators across Instagram, YouTube, and TikTok.

---

## Project Overview

Wobb lets marketing teams discover and shortlist influencers for campaigns. This frontend reads from local JSON data (simulating an API) and provides a polished SaaS-style dashboard experience with persistent list management.

---

## Architecture

The application follows a **feature-folder** architecture. Business logic is separated from UI, state is centralized in Zustand stores, and components are small and focused.

```
src/
  app/                    # App shell: Layout (nav + sidebar)
  features/
    search/               # SearchBar, PlatformFilter, SearchPage
    profiles/             # ProfileCard, ProfileList, ProfileDetailPage, Skeleton
    selected/             # SelectedPanel, SelectedDrawer, SelectedCard, EmptyState
  components/
    ui/                   # Shared primitives: Button, Badge, Skeleton, Avatar
  store/
    useSearchStore.ts     # Platform + search query state (Zustand)
    useSelectedStore.ts   # Persisted selected list (Zustand + persist middleware)
  hooks/
    useDebounce.ts        # Generic debounce hook
    useFilteredProfiles.ts # Memoized filtering hook (reads from store)
    useCopyToClipboard.ts # Clipboard + transient feedback hook
  types/
    index.ts              # All TypeScript interfaces
  utils/
    cn.ts                 # clsx + tailwind-merge helper
    dataHelpers.ts        # Profile extraction + filtering
    formatters.ts         # formatNumber, formatEngagementRate
    profileLoader.ts      # Dynamic JSON import via import.meta.glob
  constants/
    platforms.ts          # Platform metadata (labels, colors, icons)
  assets/data/            # Static JSON data (search results + profile details)
```

---

## Features

### Search & Discovery
- **Debounced search** — 300ms debounce prevents excessive filtering on every keystroke
- **Case-insensitive matching** — matches on both `username` and `fullname`
- **Search highlighting** — matching text is highlighted inline on each card
- **Clear search button** — one-click reset with keyboard support
- **Results count** — live counter updates with filter context

### Platform Filters
- Animated pill buttons with platform-specific colors (Instagram pink, YouTube red, TikTok sky)
- `aria-pressed` for screen reader accessibility
- Switching platform clears the search automatically

### Influencer Cards
- Avatar with initials fallback if image fails
- Verified badge (blue checkmark)
- Platform badge with icon
- Formatted follower counts (`640M`, `2.3K`)
- Engagement rate badge
- **Add to List** / **Remove from List** toggle with toast feedback
- Hover lift animation (Framer Motion)
- Full keyboard navigation

### Profile Detail Page
- **Skeleton loading** — matches the real page layout to prevent layout shift
- Statistics grid: followers, engagement rate, engagements, posts, avg. likes/comments/views
- **Copy username** with 2-second copied state
- **Share** — uses Web Share API on mobile, clipboard fallback on desktop
- **Add/Remove from list** with live state from Zustand
- Back navigation with browser history preserved
- Responsive hero section

### Selected List
- **Persistent** — survives page refresh via `localStorage` (Zustand persist middleware)
- **Desktop**: sticky right sidebar (272px, always visible)
- **Mobile**: slide-in drawer with backdrop, triggered by nav button
- **Deduplication** — composite key `user_id::platform` prevents adding the same entry twice
- Same person on different platforms = separate entries (by design)
- **Clear all** with one click
- Animated add/remove transitions (Framer Motion AnimatePresence)
- Clicking a card navigates to the full profile

---

## Libraries

| Library | Purpose |
|---------|---------|
| `zustand` | Feature-based state management, no Provider boilerplate |
| `zustand/middleware/persist` | localStorage persistence for selected list |
| `framer-motion` | Page transitions, card hover, drawer animation, list reorder |
| `react-icons` (ri + si) | Icon set: search, close, platform icons, action icons |
| `react-hot-toast` | Non-intrusive toast notifications for add/remove |
| `clsx` + `tailwind-merge` | Conditional class merging without conflicts |
| `react-router-dom` v7 | Client-side routing with `useParams`, `useSearchParams` |

---

## Bugs Fixed

| Bug | Impact | Fix |
|-----|--------|-----|
| Case-sensitive username search | Medium | Added `.toLowerCase()` to both sides of comparison |
| Engagement rate × 10,000 | High | Fixed formula to `× 100` |
| Engagements stat showed rate, not count | High | Display raw `user.engagements` number |
| Add to List entirely disabled | Critical | Implemented full Zustand-backed add/remove flow |
| Hardcoded `w-[700px]` card width | Medium | Replaced with responsive grid layout |
| Missing `alt` attributes on images | Medium | Added to all `<img>` elements |
| No 404 route | Medium | Added `path="*"` route with friendly page |
| Dead `clickCount` state | Low | Removed; was never surfaced to user |
| `filterProfiles` case-sensitive | Medium | Fixed as above |
| Fragile `profileLoader` type casting | Medium | Proper typed glob + try/catch |
| No loading skeleton on profile page | Medium | Full `ProfileDetailSkeleton` component |
| No debounce on search | Low | `useDebounce(300ms)` in `useFilteredProfiles` |

---

## Performance

- **`React.memo`** on `ProfileCard`, `ProfileList`, `SelectedCard`, `PlatformFilter`, `SearchBar`
- **`useMemo`** for profile extraction and filtering in `useFilteredProfiles`
- **`useCallback`** on all event handlers passed as props
- **Zustand selectors** — components subscribe to the narrowest slice (`useSelectedCount`, `useIsSelected`)
- **Lazy routes** — `ProfileDetailPage` is code-split via `React.lazy` + `Suspense`
- **`import.meta.glob`** — profile JSONs are only loaded on-demand when the detail page is visited
- **Debounced search** — filtering runs at most once per 300ms idle window
- Proper `key` props — `user_id::platform` composite key prevents unmounting on filter change

---

## Accessibility

- Semantic HTML: `<header>`, `<main>`, `<aside>`, `<nav>`, `<section>`, `<article>`
- Every interactive element has `aria-label`
- Platform filter buttons use `aria-pressed`
- Results list uses `aria-live="polite"` for screen reader announcements
- Selected drawer uses `role="dialog"` + `aria-modal`
- Loading skeletons use `aria-busy` + `aria-label`
- `focus-visible` ring on all focusable elements
- All images have `alt` attributes
- Color contrast ≥ WCAG AA throughout

---

## Trade-offs

- **No React Context** — Zustand was chosen for simpler code, no Provider nesting, and built-in persistence middleware. The trade-off is a dependency, but it's widely adopted and tiny.
- **Static JSON data** — the app simulates an API using `import.meta.glob`. A real app would use `react-query` / `swr` for caching and revalidation.
- **No drag reorder** — `react-beautiful-dnd` is deprecated and the scope didn't justify adding `@dnd-kit`. It's a natural future improvement.
- **Profile data coverage** — only 6 profiles have detail JSON files; others show the "not found" state gracefully.

---

## Future Improvements

- [ ] Real API integration with `react-query` (caching, loading, error states)
- [ ] Dark/light mode toggle in nav
- [ ] Drag-to-reorder selected list with `@dnd-kit/sortable`
- [ ] Bulk export selected list (CSV / email)
- [ ] Advanced filters: follower range, engagement threshold, country
- [ ] Infinite scroll or pagination on the search list
- [ ] Profile comparison view (side by side)
- [ ] E2E tests with Playwright

---

## Getting Started

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build

# Lint
npm run lint

# Preview production build
npm run preview
```

---

## Deployment

The app is a pure static SPA — deploy to any CDN:

- **Vercel**: `vercel --prod` (auto-detects Vite)
- **Netlify**: drag-and-drop `dist/` folder
- **GitHub Pages**: set `base` in `vite.config.ts` and push `dist/`

---

*Built with React 19, TypeScript, Vite 8, Tailwind CSS v4, Zustand, and Framer Motion.*
