import { bindings, defineConfig } from 'cf/config';
import * as entrypoint from '@astrojs/cloudflare/entrypoints/server' with { type: 'cf-worker' };

export default defineConfig({
	worker: {
		name: "owenvey-com",
		compatibilityDate: "2026-11-27",
		compatibilityFlags: ['global_fetch_strictly_public'],
		entrypoint,
		env: {
			ASSETS: bindings.assets(),
		},
		// Unknown paths get dist/404.html (with a 404 status) straight from the asset layer.
		assets: {
			notFoundHandling: "404-page",
		},
		// Both hostnames serve the site; a Cloudflare redirect rule sends www to the apex.
		domains: ["owenvey.com", "www.owenvey.com"],
		observability: {
			enabled: true,
		},
	},
});
