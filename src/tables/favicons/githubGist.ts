import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

const favicons = faviconRows([{ key: 'icon', main: '{scheme}://github.com/{username}.png' }])

/** @deprecated Use `githubGist` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const githubGist = defineFaviconUrls('github-gist', favicons, {
  lenient: { hostWww: false },
})
