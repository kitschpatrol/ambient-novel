import { knipConfig } from '@kitschpatrol/knip-config'

export default knipConfig({
	entry: [
		'cloudflare.config.ts',
		'src/global.css',
		'src/lib/components/**/*.svelte',
		'src/lib/utils/**/*.ts',
		'src/store.ts',
	],
	ignoreBinaries: ['jq'],
	ignoreDependencies: [
		'@types/howler',
		'@types/pdf-parse',
		'modern-web-guidance', // Provides an agent skill through pnpm's skill linking.
		'node-jq',
		'workbox-build',
	],
})
