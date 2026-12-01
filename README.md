# A Little Brighter

A small, static, mobile-first storybook garden for Allyzah. Open `index.html` locally or publish this folder with GitHub Pages. After unlocking, the welcome screen offers a gentle check-in and her photo, followed by a garden of 20 unlabeled blossoms and notes.

## Passcode

The entry screen requires `03202026` (MMDDYYYY), then the visitor presses the lock button. The visible clue only shows the date format. The keypad allows unlimited tries.

## Add real photos

The original photo in `assets/photos/` appears on the welcome screen immediately after the passcode and opens in the photo viewer. There is no photo upload control.

For a permanent GitHub Pages version, put the original image files in `assets/photos/`, then add their paths in `script.js` inside the `PHOTO_ASSETS` array and redeploy. Keep each original file unchanged.

## Add local music

The local song in `assets/music/` starts when the passcode is accepted. The toggle switches between “music on” and “music off.”

## Interactions

- Numeric keypad, keyboard number keys, Backspace, and Enter work on the lock screen.
- Discover all 20 flowers to reveal the teddy section. Each bloom's note pops up above it; the last rose hides a tiny callback to the first garden.
- The photo modal closes with its close button, by clicking the backdrop, or with Escape.
- The final letter's restart button resets flower progress.
- The design respects reduced-motion preferences.

The fonts use system fallbacks, and all illustrations are CSS or text shapes; there are no required external services.
