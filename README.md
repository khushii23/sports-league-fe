# Notes on Tools & Design Decisions

## AI Usage

AI assistance was used only in a limited scope:

* **TypeScript typings** – to validate prop types, interfaces, and improve type safety.
* **CSS refinements** – for spacing, layout cleanup, and responsive alignment.

All **core logic, architecture, state handling, filtering, caching, and component structure** were implemented manually and understood in full.

---

## Design & Implementation Decisions

### Component Structure

The application follows a simple **component-based React architecture**:

* **App** – data fetching, state management, filtering logic, and caching
* **LeagueList** – rendering the filtered collection
* **LeagueCard** – individual league display and badge handling
* **SearchBar & SportFilter** – reusable input controls

This keeps responsibilities clear and mirrors common production patterns.

---

### State & Performance

* Used **React hooks only** to keep the solution lightweight.
* Implemented **debounced search** to avoid unnecessary filtering on every keystroke.
* Used **memoized filtering** for efficiency.
* Added **client-side badge caching** to prevent duplicate API requests.

---

### UX Choices

* Simple, responsive **grid layout** for readability.
* **Placeholder badge** when no badge is available.
* Clear **loading** and **empty state** handling.
* Focus remained on **functionality and correctness** rather than heavy styling, as required.

---

## Possible Improvements

With more time, the following could be added:

* Data caching via **React Query**
* **Unit tests** for components and hooks
* Accessibility improvements
* Skeleton loading states and polish

---

## Summary

The implementation prioritizes:

* Clear product logic
* Maintainable component structure
* Performance awareness
* Type safety
