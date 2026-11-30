# Security Policy — Watchtower AI

## Air-Gapped & Hardened Architecture

**Watchtower AI** is a 100% air-gapped, client-side static web application (React 18, TypeScript, Three.js / React Three Fiber, Zustand, Web Audio API) built with defense-in-depth hardening:
- **Browser-Enforced Air-Gap CSP:** Production builds automatically inject `Content-Security-Policy` with `connect-src 'none'`, `script-src 'self'`, `object-src 'none'`, `base-uri 'none'`, and `form-action 'none'` (see `vite.config.ts`).
- **Hardened HTTP Security Headers:** Includes ready-to-deploy `public/_headers` (Cloudflare Pages / Netlify) and `vercel.json` enforcing `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, restrictive `Permissions-Policy`, `COOP/CORP: same-origin`, and `HSTS`.
- **Zero External Dependencies at Runtime:** Zero backend servers, zero databases, zero cookies/`localStorage`, zero Google Fonts/CDN scripts, and zero API keys — runs completely offline in air-gapped environments.
- **Hardened Build & Dev Defaults:** `127.0.0.1` loopback-only dev/preview server binding, `sourcemap: false`, stripped `debugger` statements, and a zero-telemetry React `ErrorBoundary` + `webglcontextlost` handler.

## Supported Versions

| Version | Supported |
| :--- | :---: |
| `1.0.x` | Yes |

## Reporting a Vulnerability

If you discover a security vulnerability, dependency CVE, or unsafe rendering issue in Watchtower AI:
1. Please open a private security advisory via GitHub's **Security → Advisories → Report a vulnerability** workflow on this repository (preferred), or open a responsibly detailed issue if no exploit risk is involved.
2. Include clear reproduction steps, affected file(s), and potential impact.
3. Valid reports will be reviewed promptly and remediated in a follow-up release.
