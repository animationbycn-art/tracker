# Using Tracker

Live app: `https://animationbycn-art.github.io/tracker/`

## Your data lives on each device, separately
Your progress is saved only in the browser you use. Each of these keeps its **own separate copy**:
- the old `index.html` you double-click on your computer
- Safari on your iPhone
- the Tracker app on your iPhone Home Screen
- any browser on your computer

To move your progress from one to another, use **Settings → Data → Export backup**, then **Restore backup** in the new place.

## Moving to the new app (do this once)
1. Open the **old** version you've been using and go to **Settings → Data → Export backup**. Save the `.json` file. On iPhone choose "Save to Files". On a computer it goes to Downloads.
2. On your iPhone, open the live link in **Safari**.
3. Tap **Share** (it may be under the **•••** button at the bottom), then **Add to Home Screen**, then **Add**.
4. Open **Tracker** from the new Home Screen icon. Go to **Settings → Data → Restore backup** and pick the file. If anything looks wrong, tap **Undo last restore**.
5. Offline check: turn on **Airplane Mode**, swipe the app closed, then open it again. It should load with your data.

## Study tools
- **Check-up** (on any chapter page): one question per skill, then it tells you where to start.
- **Skill map** (Mathematics or Physics → Overview): pick a goal and see what it builds on.
- **Copy for AI tutor** (while practising): copies the question and your work to paste into any AI chat. Using it before you answer counts as a hint. AI can be wrong, so trust the app's answer over the chat.

## Good habits
- Export a backup every week or two, and keep it in Files or iCloud Drive.
- Your version number is at the bottom of the Settings → Data card.

## Updating the app (for you or Claude)
1. Edit files in `src/` (never `index.html` directly).
2. Run `npm run build`, then `npm test`.
3. Commit and push to GitHub: `git add -A`, `git commit -m "what changed"`, then `git push`.
4. GitHub rebuilds, tests and publishes the update automatically in about 2 minutes. Your open app shows **"Update available – Reload"**. Tap it. Your data is kept.

## Handy commands
- `npm run build`: builds `index.html` (opens by double-clicking) and `dist/` (the installable version).
- `npm test`: runs every test.
- `npm run serve`: previews `dist/` at http://localhost:8080.
