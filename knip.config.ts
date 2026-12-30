import { knipConfig } from '@kitschpatrol/knip-config'

export default knipConfig({
	entry: ['src/lib/components/**/*.svelte', 'src/lib/utils/**/*.ts', 'src/store.ts'],
	ignoreBinaries: ['jq'],
	ignoreDependencies: ['@types/pdf-parse'],
})
