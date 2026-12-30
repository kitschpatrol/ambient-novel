import { defineConfig, triggers } from 'cf/config'

export default defineConfig({
	worker: {
		assets: {
			htmlHandling: 'drop-trailing-slash',
			notFoundHandling: '404-page',
		},
		compatibilityDate: '2026-02-02',
		name: 'ambient-novel',
		triggers: [
			triggers.fetch({
				pattern: 'thevalentinemob.com/*',
			}),
		],
		workersDev: false,
	},
})
