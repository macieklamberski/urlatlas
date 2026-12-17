import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { noLeadingAtRegex } from '../utils/urls.js'

// cors.archive.org serves every feed path archive.org serves. The retired web1, feeds, webdev,
// recall and movie0 hosts redirect to the same path on archive.org.
export const hosts = {
  exact: [
    'archive.org',
    'www.archive.org',
    'cors.archive.org',
    'web1.archive.org',
    'feeds.archive.org',
    'webdev.archive.org',
    'recall.archive.org',
    'movie0.archive.org',
  ],
}

// An account is `/details/@{user}` and a collection `/details/{collection}`, with nothing behind
// it. A `sin` search runs over full text, captions or captures, which the search feed does not.
const pages = urlRows([
  { key: 'account', main: '{scheme}://archive.org/details/@{user}{/tail*}' },
  {
    key: 'collection',
    main: '{scheme}://archive.org/details/{collection}',
    checks: { collection: noLeadingAtRegex },
  },
  { key: 'textSearch', main: '{scheme}://archive.org/search?query={query}&sin={sin}' },
  { key: 'search', main: '{scheme}://archive.org/search?query={query}' },
])

export const internetArchive = definePageUrls(pages, {
  hosts,
  lenient: { trailingSlash: true, textCase: true },
})
