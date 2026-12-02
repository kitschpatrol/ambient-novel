import type { Handle } from '@sveltejs/kit'
import type { MinifierOptions } from 'html-minifier'
import { minify } from 'html-minifier'
// eslint-disable-next-line import/no-unresolved
import { building } from '$app/environment'

const minificationOptions: MinifierOptions = {
	collapseBooleanAttributes: true,
	collapseWhitespace: true,
	conservativeCollapse: true,
	decodeEntities: true,
	ignoreCustomComments: [/^#/],
	minifyCSS: true,
	minifyJS: false,
	removeAttributeQuotes: true,
	removeComments: false, // Some hydration code needs comments, so leave them in
	removeDefaultTypeAttributes: true,
	removeOptionalTags: true,
	removeRedundantAttributes: true,
	sortAttributes: true,
	sortClassNames: true,
}

// eslint-disable-next-line jsdoc/require-jsdoc
export async function handle({ event, resolve }: Parameters<Handle>[0]) {
	let page = ''

	return resolve(event, {
		async transformPageChunk({ done, html }) {
			page += html
			// Hold back partial chunks until the whole page is available
			if (!done) {
				return
			}

			return building ? minify(page, minificationOptions) : page
		},
	})
}
