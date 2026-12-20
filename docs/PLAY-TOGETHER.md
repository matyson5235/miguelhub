# Play together

Listen to the same track with another person. One person creates a room, the
other joins with the room code. Both can add tracks to the shared queue and both
can play, pause and skip.

On the website you can sign in with Google (with a redirect fallback when a
browser blocks the popup) or continue as a guest. In the desktop app, **Sign in
with Google** opens the sign-in bridge page in your normal browser, then hands
the session back to the app; **Continue as guest** still works too. The desktop
app keeps the session on disk and restores it at every launch, so you stay
signed in across restarts. Rooms use the Firebase Realtime Database, so no server
is needed: the site stays a static Vercel deploy.

When you sign in, the app joins room `JBKGH` automatically when that room
exists. Otherwise it looks up the newest room (by `createdAt`). If that lookup
fails, it tries the last room saved on this device. After you leave a room in the same session, the app does not join it
again.

## What you must set up once

Prefer the command line? Use `docs/FIREBASE-CLI-SETUP.md`. It does the same job
with the Firebase CLI and keeps the steps in one list.

1. Go to <https://console.firebase.google.com> and create a project.
2. In the project, open **Build → Authentication → Sign-in method** and turn on
   **Google** and **Anonymous**. Add your support email when Firebase asks for it.
3. Open **Build → Realtime Database → Create Database**. Pick a region. Copy the
   database URL (it looks like `https://your-project-default-rtdb.firebaseio.com`).
4. Open the **Rules** tab of the database, paste the content of
   `database.rules.json` from this repo, and publish it.
5. Open **Project settings → General → Your apps**, add a **Web app**, and copy
   the `firebaseConfig` values.
6. Create a `.env.local` file in the repo root with these names (see
   `.env.example`):
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_DATABASE_URL`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_APP_ID`
7. In **Authentication → Settings → Authorized domains**, add `localhost` (it is
   there by default) and `miguel-hub.online`.
8. On Vercel, add the same five variables in **Project → Settings → Environment
   Variables**, then redeploy. The build also writes the public web config to
   `firebase-config.json`, which the desktop app fetches at runtime so the keys
   never need to be committed to git.

Without these values the site works as before and the Play together panel says
that sign-in is not set up.

## How it works

- `src/lib/firebase.ts` reads the environment values, or fetches the runtime
  config from the website in the desktop app, and starts Firebase.
- `src/auth/useAuth.ts` signs in with Google (or as a guest) and keeps the session.
- `src/rooms/useRoom.ts` creates and joins rooms, keeps the shared queue, and
  tracks who started which track and when.
- `src/components/SyncedPlayer.tsx` plays the room track with the YouTube
  player and seeks to the shared position when it drifts by more than 2 seconds.
- `src/components/RoomPanel.tsx` is the compact bottom dock with the shared video, queue and room code.

The database rules allow signed-in users to read the `rooms` list and index it
by `createdAt` for this lookup. Deploy `database.rules.json` when you change the
rules:

```sh
firebase deploy --only database --project miguelhub-app
```

Room data lives in `rooms/<CODE>`:

```
hostUid, hostName, createdAt
current:   the track that is playing
startedAt: server time when the track started
startElapsed / pausedElapsed: position inside the track
paused:    true or false
queue/<key>: tracks waiting to play
members/<uid>: name and join time
```

The host leaving deletes the room. A guest leaving only removes their name.
