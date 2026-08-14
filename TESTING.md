# Testing

100% test coverage is the key to great vibe coding. Tests let you move fast, trust
your instincts, and ship with confidence — without them, vibe coding is just yolo
coding. With tests, it's a superpower.

## Framework

Vitest + React Testing Library, jsdom environment.

## Run tests

```bash
npm test
```

## Layers

- **Unit/component tests** — `src/**/*.test.jsx` next to the component they test. Render with Testing Library, assert on user-visible behavior (what's on screen, what got submitted), not implementation details.
- **Integration** — none yet; add when a flow spans multiple components (e.g. menu → cart → checkout).
- **E2E** — none yet; `/qa` (gstack) covers this via browser-based testing against a running dev server.

## Conventions

- File naming: `ComponentName.test.jsx` colocated with `ComponentName.jsx`.
- Use `@testing-library/user-event` for interactions, not `fireEvent` directly.
- Mock `global.fetch` for components that call Netlify functions; assert on the request body, not just that fetch was called.
- Assert real behavior (`toHaveValue`, `toHaveBeenCalledWith`, visible text) — never `expect(x).toBeDefined()`.
