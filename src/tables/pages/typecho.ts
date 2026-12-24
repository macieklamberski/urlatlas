import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

const checks = { page: digitsRegex, contentId: digitsRegex }

// A theme or plugin asset sits under the site root, as `/blog/usr/themes/default/style.css`, so its
// URL gives the root every page is read under. The home page and its later pages serve the posts
// feed, and a site without URL rewriting routes every page through `/index.php`.
const pages = urlRows([
  { key: 'asset', main: '{scheme}://{host}{/base*}/usr/themes{/tail*}' },
  { key: 'asset', main: '{scheme}://{host}{/base*}/usr/plugins{/tail*}' },
  // Without permalinks, a post or a page is its id in the query of the home page.
  { key: 'home', main: '{scheme}://{host}{/base*}/index.php?cid={contentId}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/?cid={contentId}' },
  {
    key: 'home',
    main: '{scheme}://{host}{/base*}/index.php',
    aliases: [
      '{scheme}://{host}{/base*}/index.php/feed/',
      '{scheme}://{host}{/base*}/index.php/feed/rss/',
      '{scheme}://{host}{/base*}/index.php/feed/atom/',
      '{scheme}://{host}{/base*}/index.php/feed/comments/',
      '{scheme}://{host}{/base*}/index.php/feed/rss/comments/',
      '{scheme}://{host}{/base*}/index.php/feed/atom/comments/',
    ],
    lenient: { trailingSlash: true },
  },
  { key: 'home', main: '{scheme}://{host}{/base*}/index.php/page/{page}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/index.php/page/{page}/' },
  {
    key: 'page',
    main: '{scheme}://{host}{/base*}/index.php{/directory*}/',
    aliases: [
      '{scheme}://{host}{/base*}/index.php/feed{/directory*}/',
      '{scheme}://{host}{/base*}/index.php/feed/rss{/directory*}/',
      '{scheme}://{host}{/base*}/index.php/feed/atom{/directory*}/',
    ],
  },
  {
    key: 'page',
    main: '{scheme}://{host}{/base*}/index.php{/path*}',
    aliases: [
      '{scheme}://{host}{/base*}/index.php/feed{/path*}',
      '{scheme}://{host}{/base*}/index.php/feed/rss{/path*}',
      '{scheme}://{host}{/base*}/index.php/feed/atom{/path*}',
    ],
  },
  {
    key: 'home',
    main: '{scheme}://{host}{/base*}',
    aliases: [
      '{scheme}://{host}{/base*}/feed/',
      '{scheme}://{host}{/base*}/feed/rss/',
      '{scheme}://{host}{/base*}/feed/atom/',
      '{scheme}://{host}{/base*}/feed/comments/',
      '{scheme}://{host}{/base*}/feed/rss/comments/',
      '{scheme}://{host}{/base*}/feed/atom/comments/',
    ],
    lenient: { trailingSlash: true },
  },
  { key: 'home', main: '{scheme}://{host}{/base*}/page/{page}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/page/{page}/' },
  {
    key: 'page',
    main: '{scheme}://{host}{/base*}{/directory*}/',
    aliases: [
      '{scheme}://{host}{/base*}/feed{/directory*}/',
      '{scheme}://{host}{/base*}/feed/rss{/directory*}/',
      '{scheme}://{host}{/base*}/feed/atom{/directory*}/',
    ],
  },
  {
    key: 'page',
    main: '{scheme}://{host}{/base*}{/path*}',
    aliases: [
      '{scheme}://{host}{/base*}/feed{/path*}',
      '{scheme}://{host}{/base*}/feed/rss{/path*}',
      '{scheme}://{host}{/base*}/feed/atom{/path*}',
    ],
  },
])

export const typecho = definePageUrls(pages, { checks, lenient: { textCase: true } })
