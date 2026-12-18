# QUICK DRAW — Phase 1 Foundation

A responsive 2D tactical-style web UI prototype for the QUICK DRAW reflex shooting game.

## Included
- Tactical dashboard / home screen
- Responsive desktop and mobile navigation
- Local demo operator registration (saved in browser localStorage)
- Operator name reflected in the header
- Placeholder navigation for future game modules

## Run locally
Open `index.html` in a modern browser, or serve this folder with any static web server.

## GitHub Pages
Upload the contents of this folder to the root of a GitHub repository and enable GitHub Pages from the repository's Settings.

## Current implementation status
- Phase 1 UI foundation: implemented
- Authentication: local demo only; Firebase Authentication not connected yet
- Database: not connected yet
- 1v1 / NPC / XP / weapons / store: planned for later phases

## Next step
Configure a Firebase project, then connect Firebase Authentication and Firestore. Do not commit private service credentials. Firebase web app configuration is intended to be public, but security must be enforced with Firestore Security Rules.
