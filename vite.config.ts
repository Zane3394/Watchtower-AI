import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Injects a strict browser-enforced Air-Gap Content Security Policy into production builds:
 * - connect-src 'none' guarantees zero outbound network requests (XHR, fetch, WebSocket, EventSource)
 * - script-src 'self' blocks all inline/remote script injection
 * - object-src 'none', base-uri 'none', form-action 'none' eliminate legacy DOM/injection vectors
 */
function airGapCspPlugin(): Plugin {
  return {
    name: 'watchtower-airgap-csp',
    apply: 'build',
    transformIndexHtml(html) {
      const csp = [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data: blob:",
        "font-src 'self'",
        "connect-src 'none'",
        "media-src 'self' blob:",
        "object-src 'none'",
        "base-uri 'none'",
        "form-action 'none'",
      ].join('; ');

      return html.replace(
        '<meta name="referrer" content="no-referrer" />',
        `<meta name="referrer" content="no-referrer" />\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />`
      );
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), airGapCspPlugin()],
  server: {
    port: 5173,
    // Bind strictly to loopback interface by default (prevents unintended LAN exposure)
    host: '127.0.0.1',
  },
  preview: {
    port: 4173,
    host: '127.0.0.1',
  },
  esbuild: {
    drop: ['debugger'],
  },
  build: {
    // Prevent leaking internal source layout in production bundles
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'vendor-three';
          if (id.includes('node_modules/@react-three')) return 'vendor-r3f';
          if (id.includes('node_modules/react') || id.includes('node_modules/zustand')) {
            return 'vendor-react';
          }
          return undefined;
        },
      },
    },
  },
});
