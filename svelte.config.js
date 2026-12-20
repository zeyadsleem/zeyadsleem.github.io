import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: undefined,
			precompress: false,
			strict: true
		}),
		paths: {
			// User site (zeyadsleem.github.io) is served from the root: no base
			// path. Ignoring BASE_PATH on purpose — the deploy workflow's
			// conditional always evaluated to /zeyadsleem.github.io ('' is falsy
			// in GitHub expressions), which broke absolute asset URLs such as
			// the font preloads.
			base: ''
		}
	}
};

export default config;
