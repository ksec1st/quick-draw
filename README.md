# QUICK DRAW — PHASE 2

2D Tactical Reflex Arena / Online 1v1 matchmaking + solo NPC-style reaction training.

## Included
- Phase 1 dashboard and operator profile (local browser storage)
- 1v1 matchmaking using Firebase Realtime Database
- 3-2-1 countdown, randomized signal delay, reaction measurement
- Early-shot / false-start handling and result display
- Solo reaction training with XP and personal-best bonus
- Responsive tactical UI

## Run locally
Because this project uses JavaScript modules, do not open `index.html` directly with `file://`.
Run a local static server in this folder, for example:

```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

## Firebase setup (required for online matchmaking)
1. Create a Firebase project at https://console.firebase.google.com/.
2. Add a Web App and copy its config.
3. In Authentication > Sign-in method, enable **Anonymous**.
4. In Realtime Database, create a database.
5. Copy `firebase-config.js.example` to `firebase-config.js` and fill in the values.
6. In `index.html`, add `<script type="module" src="firebase-config.js"></script>`? **Do not do this**; instead expose config by replacing the top of `script.js` with the `window.QD_FIREBASE_CONFIG` assignment below, before imports are not allowed in ES modules. The easiest option is to replace the `cfgReady` function source and initialize config as described:

Edit `script.js`: add this import after the existing Firebase imports:

```js
import { firebaseConfig } from './firebase-config.js';
window.QD_FIREBASE_CONFIG = firebaseConfig;
```

Replace `firebase-config.js` with your actual values based on the example file.

7. Add your GitHub Pages domain and `localhost` to Firebase Authentication > Settings > Authorized domains.

### Realtime Database rules (development prototype)
Use the following rules for initial testing only. They allow authenticated anonymous users to read/write the game namespace. Do not treat this as production-secure anti-cheat protection.

```json
{
  "rules": {
    "quickdraw": {
      ".read": "auth != null",
      ".write": "auth != null"
    }
  }
}
```

## Important prototype limitations
- Online matching requires your own Firebase project/configuration and database rules.
- Reaction time is measured on each browser client. This prototype is suitable for playtesting, not ranked competition or prize matches; client-side timing and permissive database rules can be manipulated.
- The current online result is a lightweight prototype. A trusted server/Cloud Functions validation layer, matchmaking cleanup, reconnect handling, and robust anti-cheat should be added before public competitive release.
- The training mode is a timed reaction drill (NPC-style target cue), not a moving/shootable 2D character yet.
- Operator data and XP are currently stored in localStorage. Cloud profile sync and secure XP grants are later phases.

## Deploy to GitHub Pages
Upload the complete project folder contents to your repository root (or the selected Pages folder). Keep `index.html`, `style.css`, `script.js`, and `firebase-config.js` together.
