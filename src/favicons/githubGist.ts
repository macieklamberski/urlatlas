import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

const favicons = faviconRows([{ key: 'icon', main: 'https://github.com/{username}.png' }])

export const githubGist = /* @__PURE__ */ defineFaviconUrls('github-gist', favicons, {
  lenient: { hostWww: false },
})
