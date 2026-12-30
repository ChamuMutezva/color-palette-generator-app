## Recommended workflow

1. Use one **Generate palette** button to create and display five colors at once.
2. Keep the current five colors in your app's state while the page is open. Each color can have its own **Copy** button and, if useful, a **Lock** or **Regenerate** control.
3. When generating again, replace unlocked colors and preserve locked ones. A per-color regenerate control should change only that color.
4. If palettes should remain after a refresh, save the current palette in `localStorage`. Use a backend/database only if users need accounts, sharing, or syncing across devices.

## Should the colors go in `data.json`?

Usually not. Use `data.json` for fixed sample palettes or configuration. Generated colors are dynamic user data, so keep them in application state and optionally persist them in `localStorage`.

## Button choice

Prefer one button that generates all five colors. Five buttons that each generate the whole palette would be confusing; use individual buttons only for actions on their own color, such as copy or regenerate.

