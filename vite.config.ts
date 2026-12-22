import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function runtimeConfigs(env: Record<string, string>): Plugin {
  return {
    name: 'runtime-configs',
    generateBundle() {
      const config = {
        apiKey: env.VITE_FIREBASE_API_KEY,
        authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
        databaseURL: env.VITE_FIREBASE_DATABASE_URL,
        projectId: env.VITE_FIREBASE_PROJECT_ID,
        appId: env.VITE_FIREBASE_APP_ID,
      };
      if (config.apiKey && config.authDomain && config.databaseURL && config.projectId && config.appId) {
        this.emitFile({
          type: 'asset',
          fileName: 'firebase-config.json',
          source: JSON.stringify(config),
        });
      }
      const spotifyClientId = env.VITE_SPOTIFY_CLIENT_ID?.trim();
      if (spotifyClientId) {
        this.emitFile({
          type: 'asset',
          fileName: 'spotify-config.json',
          source: JSON.stringify({ clientId: spotifyClientId }),
        });
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  return {
    plugins: [react(), runtimeConfigs(env)],
  };
});
