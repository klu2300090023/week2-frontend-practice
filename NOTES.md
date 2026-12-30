# Week 2 Frontend Practice — Notes

## Day 1: Setup, Styling & Routing
- Initialized the `week2-frontend-practice` project with Vite + React and verified the dev server via `npm run dev`.
- Configured Tailwind CSS v4 using the `@tailwindcss/vite` plugin in `vite.config.js` and `@import "tailwindcss";` in `src/index.css`.
- Built the routing shell in `src/App.jsx` with React Router (`BrowserRouter`, `Routes`, `Route`, `Link`), including a top navbar (`Week 2 Catalog`, `Catalog`, `Cart (0)`) and placeholder routes for `/` and `/cart`.

## Day 2: Redux Toolkit Foundationss
- Installed `@reduxjs/toolkit`, `react-redux`, and `axios` inside `D:\week2-frontend-practice`.
- Created `src/store/cartSlice.js` with `initialState: { items: [] }` and the `addToCart` reducer (increments `quantity` if the item exists, otherwise pushes `{ ...action.payload, quantity: 1 }`).
- Created `src/store/store.js` using `configureStore` to register `cartReducer` under `cart`.
- Wrapped `<App />` in `<Provider store={store}>` inside `src/main.jsx` so child components can read and dispatch cart state.

## Week 2 — Day 3 (Product Catalog & API Fetching)
- Fetched 8 products from FakeStoreAPI (`https://fakestoreapi.com/products?limit=8`) using `axios` inside `useEffect` (`[]` dependency array so it runs once on mount).
- Managed `products` and `loading` state with `useState`, showing a loading message before rendering.
- Rendered responsive product cards in Tailwind CSS v4 grid (`CatalogPlaceholder`) with API-hosted images, titles, prices, and placeholder "Add to Cart" buttons.
- Kept routing intact between `/` (`CatalogPlaceholder`) and `/cart` (`CartPlaceholder` stub).
- Deferred: search bar filter (scheduled for next session).
- Next up (Day 4): wire Add to Cart to Redux and persist cart items in `localStorage`.