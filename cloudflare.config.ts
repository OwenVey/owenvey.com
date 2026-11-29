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
		// Both hostnames serve the site; a Cloudflare redirect rule sends www to the apex.
		domains: ["owenvey.com", "www.owenvey.com"],
		observability: {
			enabled: true,
		},
	},
});
