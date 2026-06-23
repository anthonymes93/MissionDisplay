# AnthonyOS Mission Display

Standalone Electron wrapper for the AnthonyOS Mission Display — intended for a dedicated dresser monitor.

## Install

```bash
npm install
```

## Run

```bash
npm start
```

Press **F11** to toggle fullscreen.

## Build (optional)

```bash
npm run build
```

Output goes to the `dist/` folder.

## Changing the Mission Display URL

Open [main.js](main.js) and update the `MISSION_DISPLAY_URL` constant at the top of the file:

```js
const MISSION_DISPLAY_URL = 'https://autotext-psi.vercel.app/mission-display';
```
# MissionDisplay
