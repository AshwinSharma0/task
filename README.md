# Slab 1 — React Tasks

A single React + Tailwind + react-router-dom project covering all three Slab 1 tasks.

## Projects Inside

### 1. Text Translator (`/translator`)
- Takes English text as input
- Lets you pick from 25+ target languages
- Calls **RapidAPI Microsoft Translator Text API v3** via `fetch`
- Shows translated output with copy button

**Setup**: Get a free API key at [rapidapi.com](https://rapidapi.com) → search "Microsoft Translator Text"

### 2. Random String Generator (`/generator`)
- Configurable length (4–64 chars) and character sets
- Uses all three required hooks:
  - `useState` — 7 state slices (length, options, result, history, copied, strength, autoGenerate)
  - `useCallback` — memoised `generate()` function with [length, options] deps
  - `useEffect` — 3 effects: mount init, strength compute, auto-regenerate
- Cryptographically secure via `crypto.getRandomValues`
- Password strength indicator + copy history

### 3. Client-side Routing
- `react-router-dom` v6 with `BrowserRouter`
- Routes: `/`, `/translator`, `/generator`, `/routing`
- Code examples for all key APIs: `Link`, `useNavigate`, `useParams`, `useLocation`

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Stack
- React 18
- Vite 5
- Tailwind CSS 3
- react-router-dom 6
- RapidAPI (Microsoft Translator)

## Project Structure
```
src/
  main.jsx          # Entry — wraps App in BrowserRouter
  App.jsx           # Navbar + Routes
  index.css         # Tailwind + CSS variables
  pages/
    HomePage.jsx
    TranslatorPage.jsx   # Task 1 — RapidAPI Translation
    GeneratorPage.jsx    # Task 2 — useState/useCallback/useEffect
    RoutingPage.jsx      # Task 3 — Routing reference & examples
```
# task
