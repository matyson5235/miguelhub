# Firebase setup with the Firebase CLI

This plan turns on Google sign-in and the Play together rooms. It uses the
Firebase CLI, not the console, except for one short step at the end.

The Firebase CLI is already available here: `npx firebase-tools` answers with
version `15.32.1`. Google Cloud SDK (`gcloud`) is not installed and is not needed.

## Who does what

| Step | Who | Why |
| --- | --- | --- |
| 1. Log in to Firebase | You | The browser login must use your Google account |
| 2. Create the project | Me | Plain CLI command |
| 3. Register the web app and read the config | Me | Plain CLI command |
| 4. Create the database and deploy the rules | Me | Plain CLI command |
| 5. Deploy the Google provider | Me | `deploy --only auth` reads `firebase.json` |
| 6. Write `.env.local` | Me | Values come from step 3 |
| 7. Add the same values to Vercel | Me | `vercel env add`, then redeploy |
| 8. Add `miguelhub.vercel.app` and `miguel-hub.online` to authorized domains | Done via the Identity Toolkit REST API | Not a CLI command, but scripted with the saved token |

## Before you start

- A Google account that can create projects.
- A support email for the Google sign-in screen (usually the same address).
- The project ID must be unique across all of Google. `miguelhub` may be taken;
  pick a suffix such as `miguelhub-app` if the command says so.

## Step 1 — Log in (you)

```bash
npx firebase-tools login
```

A browser window opens. Choose your Google account and allow access.
Checkpoint: `npx firebase-tools projects:list` shows a table, not an error.

If you cannot use a browser here, run `npx firebase-tools login --no-localhost`
and paste the code it asks for.

## Step 2 — Create the project (me)

```bash
npx firebase-tools projects:create miguelhub-app --display-name "Miguel Hub"
```

If the ID is taken, run the same command with another ID and use that ID
everywhere below.

Checkpoint: `npx firebase-tools projects:list` lists `miguelhub-app`.

## Step 3 — Register the web app and read its config (me)

```bash
npx firebase-tools apps:create WEB "Miguel Hub Web" --project miguelhub-app
npx firebase-tools apps:sdkconfig WEB <APP_ID> --project miguelhub-app --json
```

`apps:create` prints an App ID such as `1:1234567890:web:abc123`. The second
command prints the five values the site needs:

- `apiKey`
- `authDomain`
- `projectId`
- `appId`
- plus the storage bucket, which this site does not use

The database URL comes from step 4 and is not in that output.

## Step 4 — Create the database and deploy the rules (me)

`firebase.json` and `database.rules.json` are already in the repo. The rules
allow only signed-in users to read and write rooms.

```bash
npx firebase-tools database:instances:create miguelhub-default \
  --location europe-west1 --project miguelhub-app

npx firebase-tools deploy --only database --project miguelhub-app
```

The database URL is
`https://miguelhub-default-default-rtdb.europe-west1.firebasedatabase.app`.
The exact URL is printed by `npx firebase-tools database:instances:list --project miguelhub-app`.

Note: the location cannot be changed later. Pick the one closest to your users.

## Step 5 — Enable the Google provider (me)

`firebase.json` already has the `auth` block. Replace the placeholder email first:

```json
"supportEmail": "your-address@gmail.com"
```

Then deploy it:

```bash
npx firebase-tools deploy --only auth --project miguelhub-app
```

This command turns on Google sign-in and creates the OAuth client Firebase uses.
Keep the redirect URIs without a port: `http://localhost`, not
`http://localhost:5199`. A port makes the deploy fail with
`INVALID_AUTHORIZED_DOMAIN`.

## Step 6 — Write `.env.local` (me)

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=miguelhub-app.firebaseapp.com
VITE_FIREBASE_DATABASE_URL=https://miguelhub-default-default-rtdb.europe-west1.firebasedatabase.app
VITE_FIREBASE_PROJECT_ID=miguelhub-app
VITE_FIREBASE_APP_ID=1:1234567890:web:abc123
```

`.gitignore` ignores `.env*`, so these values are not committed.

Checkpoint: `npm run dev`, open the site, click **Play together**. The panel
must show the Google button instead of the "Sign-in is not set up" message.

## Step 7 — Vercel (me)

```bash
vercel env add VITE_FIREBASE_API_KEY production
vercel env add VITE_FIREBASE_AUTH_DOMAIN production
vercel env add VITE_FIREBASE_DATABASE_URL production
vercel env add VITE_FIREBASE_PROJECT_ID production
vercel env add VITE_FIREBASE_APP_ID production
```

Add them for `preview` and `development` too if you want preview deployments to
work. Then `vercel --prod`, or redeploy from the Vercel dashboard.

## Step 8 — Authorized domains (you)

The CLI cannot edit this list. Open **Authentication → Settings → Authorized
domains** and add these bare host names, with no `https://` and no port:

- `miguelhub.vercel.app` (already there)
- `miguel-hub.online` (added)
- `localhost` (already there)

Firebase adds `<project>.firebaseapp.com` by itself.

## Test the feature

1. Open the site on your computer. Sign in with Google.
2. Click **Play together → Create room**. A 5-character code appears.
3. Open a second browser window in a private tab. Sign in with a different
   Google account, then **Play together → Join** with that code.
4. Both windows must show 2 listeners.
5. Click any track card in window 1. It appears in the shared queue in both.
6. Press **Play** on the queue item in window 1. Both windows start the same
   video, and the clocks stay within about 2 seconds.
7. Press **Pause** in window 2. Window 1 pauses too.
8. Close one window. It leaves the room. The host closing ends the room.

## If something goes wrong

| Message | Cause | Fix |
| --- | --- | --- |
| `auth/unauthorized-domain` | Host name not in the list | Step 8 |
| `auth/operation-not-allowed` | Google provider off | Run step 5 again |
| `PERMISSION_DENIED` in the browser console | Rules not deployed | Run `deploy --only database` |
| Room panel says sign-in is not set up | `.env.local` missing or empty | Step 6, then restart `npm run dev` |
| `database:instances:create` says already exists | A default instance exists | Continue with step 4's deploy |

## Rollback

- Stop using the feature: remove the five variables from `.env.local` and Vercel.
  The site then hides sign-in and works as a plain catalog.
- Remove everything: `npx firebase-tools projects:delete miguelhub-app`.
