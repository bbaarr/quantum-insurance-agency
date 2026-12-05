# Hosting on Cloudflare Workers

The site runs on Cloudflare Workers through the OpenNext adapter.

Cloudflare dashboard → Workers & Pages → the `quantum-insurance-agency` Worker → Settings → Build:

- Git repository: `bbaarr/quantum-insurance-agency`
- Branch: `preview/standalone-hero-refresh`
- Build command:
  `npm install --no-save @opennextjs/cloudflare@latest wrangler@latest && npx opennextjs-cloudflare build`
- Deploy command: `npx opennextjs-cloudflare deploy`

The adapter is installed during the build (not listed in package.json) so the
lockfile, and the Netlify build, stay unchanged.

Contact form: the browser sends enquiries straight to Formspree; the form
address is in `src/lib/enquiry.ts`. `SITE_URL` is set in wrangler.jsonc.
