# Task Manager — Flux + Redux

A very small React app that demonstrates both a simple Flux one‑way data flow and Redux for task management. It’s intentionally minimal and realistic for a 1‑day fresh‑graduate assignment.

## Features
- Add tasks
- Toggle completed state
- Remove tasks
- See a tiny Flux demo below the Redux list (for one‑way data flow)

## Architecture overview (Flux vs Redux)
- Flux (learning/demo):
	- `src/flux/dispatcher.ts`: super‑small dispatcher that broadcasts actions.
	- `src/flux/store.ts`: holds Flux state, listens to dispatcher, notifies subscribers.
	- `src/flux/actions.ts`: action creators that send events to dispatcher.
	- `src/flux/FluxDemo.tsx`: UI subscribes to the Flux store and renders.
- Redux (production‑like part used by the main UI):
	- `src/redux/tasksSlice.ts`: reducer + action creators for add/toggle/remove.
	- `src/redux/store.ts`: creates the Redux store and combines reducers.
	- `src/ui/*`: components using `useDispatch` and `useSelector`.

One‑way data flow: UI -> dispatch action -> store updates -> UI re‑renders from state. Redux centralizes this pattern with a single store and pure reducers. Flux demo shows the same idea more manually to reinforce understanding.

## Run locally
This project uses Vite for fast development. Dependencies are excluded from submission to keep the project lightweight.

```bash
# First, install dependencies (this may take a few minutes)
npm install

# Then start the development server
npm run dev

# To build for production
npm run build

# To preview the built app
npm run preview
```

**Note**: The `node_modules` folder and build artifacts are intentionally excluded from this submission to keep the file size under 15MB. Run `npm install` first to download all required dependencies.

## Notes and best practices
- Reducer is small and pure; UI updates come from Redux state via selectors for predictable re‑renders.
- Components are split by responsibility (`TaskInput`, `TaskList`, `FluxDemo`).
- Simple CSS, no UI frameworks, to keep weight low.
- If this app grew, Context or RTK Query might be considered; for now Redux is fine and not overkill.

## Screenshots
Add your screenshots here (or paste image links).
