import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { htmlFileRegex, phpFileRegex } from '../utils/urls.js'

// An instance of any domain is known only by its marker, so its feeds are built here but not
// claimed. Installs older than 0.12 answer 404 on `/feed/*` and serve `/?do=rss` instead, and
// later installs redirect `/?do=rss` to the same feed.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/feed/rss',
    format: 'rss',
    aliases: ['{scheme}://{host}{/base*}/?do=rss'],
  },
  { key: 'posts', main: '{scheme}://{host}{/base*}/feed/atom', format: 'atom' },
])

// Shaarli 0.12 and later print the mount path in the page. An older install routes every page
// through one `index.php`, so the directory of a script is the mount path. The routes of 0.12, as
// `/shaare/{hash}`, sit in the mount path and never name a folder.
const pages = urlRows([
  { key: 'site', main: '{scheme}://{host}{/base*}' },
  { key: 'site', main: '{scheme}://{host}{/base*}/shaare/{hash}' },
  { key: 'site', main: '{scheme}://{host}{/base*}/tags/cloud' },
  { key: 'site', main: '{scheme}://{host}{/base*}/tags/list' },
  { key: 'site', main: '{scheme}://{host}{/base*}/picture-wall' },
  { key: 'site', main: '{scheme}://{host}{/base*}/daily' },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/{script}{/tail*}',
    checks: { script: phpFileRegex },
  },
  { key: 'site', main: '{scheme}://{host}{/base*}/{page}', checks: { page: htmlFileRegex } },
])

export const shaarli = definePlatform({
  feeds: defineFeedUrls('shaarli', feeds, { lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages),
})
