import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

const favicons = faviconRows([{ key: 'icon', main: '{scheme}://github.com/{username}.png' }])

/** @deprecated Use the `githubGist` table of `urlatlas/icons`. */
export const githubGist = defineFaviconUrls('github-gist', favicons, {
  lenient: { hostWww: false },
})
