import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

// A site on any host is known only by its generator tag, which a feed URL does not carry, so the
// feeds are built in the site's folder and never claimed.
const feeds = feedRows([
  { key: 'section', main: '{scheme}://{host}{/base*}/rss?section={section}', format: 'rss' },
  { key: 'section', main: '{scheme}://{host}{/base*}/atom?section={section}', format: 'atom' },
  { key: 'category', main: '{scheme}://{host}{/base*}/rss?category={category}', format: 'rss' },
  { key: 'category', main: '{scheme}://{host}{/base*}/atom?category={category}', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}{/base*}/rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}{/base*}/atom', format: 'atom' },
])

// A page is read in the site folder its feed link names. A clean URL names the section first and
// a category under `/category/`, and a messy one names them in `?s=` and `?c=` on any path. An
// author page and a file download belong to the whole site, and a dotted segment is a file.
const pages = pageRows([
  { key: 'category', main: '{scheme}://{host}{/base*}{/tail*}?c={category}' },
  { key: 'section', main: '{scheme}://{host}{/base*}{/tail*}?s={section}' },
  { key: 'category', main: '{scheme}://{host}{/base*}/category/{category}{/tail*}' },
  { key: 'author', main: '{scheme}://{host}{/base*}/author/{author}{/tail*}' },
  { key: 'download', main: '{scheme}://{host}{/base*}/file_download/{id}{/tail*}' },
  {
    key: 'section',
    main: '{scheme}://{host}{/base*}/{section}{/tail*}',
    checks: { section: dotlessRegex },
  },
  { key: 'site', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const textpatternFeeds = defineFeedUrls('textpattern', feeds, {
  lenient: { trailingSlash: true },
})

export const textpatternPages = definePageUrls(pages)

export const textpattern = definePlatform({
  feeds: textpatternFeeds,
  pages: textpatternPages,
})
