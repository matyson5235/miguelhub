# Export to Spotify

Miguel Hub can turn a single track, your favorites, or a shared favorites list
into a Spotify playlist. Tracks are matched on Spotify by title and artist, and
unmatched tracks are skipped so the rest of the playlist is still created.

## One-time setup

Spotify requires every app to have its own client ID. Miguel Hub uses the
authorization code flow with PKCE, so there is **no client secret** in the site
or repo. The client ID is public.

1. Go to <https://developer.spotify.com/dashboard> and create an app.
2. In the app settings, add the redirect URI exactly as shown in the export
   dialog. For the hosted site that is:
   - `https://miguel-hub.online/` (production)
   - `http://localhost:5173/` (Vite dev server, if you use it)
   - For the desktop build, add its loopback origin if you want export there
     too; the dialog always shows the exact URI it will use.
3. On Vercel, open **Project → Settings → Environment Variables** and add:
   - `VITE_SPOTIFY_CLIENT_ID` = your Spotify app client ID
4. Redeploy. The build embeds the client ID in the web bundle and also emits
   `spotify-config.json`, which the desktop app fetches at runtime (the same way
   it loads `firebase-config.json`).

For local development, add `VITE_SPOTIFY_CLIENT_ID` to `.env.local` in the repo
root. `VITE_SPOTIFY_CLIENT_ID` is compiled into the public bundle, so never put
a client secret there.

Without a client ID, the rest of Miguel Hub works normally and the export dialog
explains the setup steps instead of failing.

## How it works

- `src/lib/spotifyConfig.ts` reads `VITE_SPOTIFY_CLIENT_ID` or fetches
  `https://miguel-hub.online/spotify-config.json`. It also computes the redirect
  URI.
- `src/lib/spotifyAuth.ts` creates the PKCE verifier/challenge and state, sends
  the browser to Spotify, exchanges the authorization code for an access token,
  and refreshes expired tokens. The token is stored in `localStorage` under
  `miguelhub.spotify.token.v1`; PKCE state is kept in `sessionStorage` until the
  redirect returns.
- `src/lib/spotifyExport.ts` searches Spotify for each track, scores candidates
  by normalized title and artist, and creates a playlist with the matches using
  `POST /me/playlists` (the old `/users/{id}/playlists` endpoint was removed in
  Spotify's February 2026 Web API migration) and `POST /playlists/{id}/items`.
- `src/hooks/useSpotify.ts` and `src/components/SpotifyExportDialog.tsx` handle
  the connect flow, progress, result link, and disconnect action.

Requested scopes:

- `playlist-modify-public`
- `playlist-modify-private`
- `user-read-private`

Playlists are created **private** by default; the dialog has a checkbox to make
one public. "Disconnect" in the export dialog removes the stored token from this
browser. Nothing is sent to Miguel Hub servers (there are none for this
feature); the browser talks directly to Spotify's Web API.

## Matching

> **Disclaimer:** Matches are found automatically by title and artist and may
> not be accurate or may point to a different version than the one in Miguel
> Hub. Always review the generated playlist in Spotify.

Spotify does not have official IDs for most YouTube meme tracks, so export
matches by title and artist:

- Bracketed parts such as `(Official Video)` and `(Audio)` are ignored when
  comparing titles.
- A candidate needs a score of at least `0.5` (title and artist combined) to be
  added.
- Each track uses up to 10 search results and picks the best-scoring candidate.
- The result screen lists tracks that could not be matched so you can add them
  manually on Spotify.

## Troubleshooting

- **"INVALID_CLIENT" or redirect error**: the redirect URI in the Spotify
  dashboard must match the dialog's URI character for character, including the
  trailing slash.
- **"Spotify export is not configured yet"**: `VITE_SPOTIFY_CLIENT_ID` was not
  set at build time and `spotify-config.json` is not being served.
- **Playlist creation fails with 403**: Spotify Development Mode apps (2026
  rules) require a Spotify Premium account for the developer, limit each app to
  the owner plus up to five allowlisted users, and require the user to be added
  under **User Management** in the Spotify developer dashboard. The requested
  scopes must also be allowed on the app.
- **Desktop app**: the embedded app loads `spotify-config.json` from
  `https://miguel-hub.online/spotify-config.json` at runtime, so the website
  needs to be deployed with the client ID. The desktop redirect URI must be
  registered too.
