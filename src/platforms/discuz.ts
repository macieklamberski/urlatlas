import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const checks = { boardId: digitsRegex }

// A board runs on its own domain and is known only by its marker, so its feeds are built here but
// not claimed. `discuz` serves Discuz! X, and `discuzLegacy` Discuz! 7 and older, which serve the
// same feeds from `rss.php`.
const feeds = feedRows([
  { key: 'board', main: '{scheme}://{host}{/base*}/forum.php?mod=rss&fid={boardId}&auth=0' },
  { key: 'site', main: '{scheme}://{host}{/base*}/forum.php?mod=rss' },
])

const legacyFeeds = feedRows([
  { key: 'board', main: '{scheme}://{host}{/base*}/rss.php?fid={boardId}&auth=0' },
  { key: 'site', main: '{scheme}://{host}{/base*}/rss.php?auth=0' },
])

// A page sits in the install's folder, the base, beside its script, except the archiver, which
// sits in an `archiver` folder inside it. A board page names the board in a `fid` parameter, in a
// rewritten `forum-{id}-{page}` segment, or on the archiver in the path or in the name of a flag.
// Every other page reads as the site.
const pages = pageRows([
  { key: 'board', main: '{scheme}://{host}{/base*}/{script}?fid={boardId}' },
  { key: 'board', main: '{scheme}://{host}{/base*}/?fid={boardId}' },
  { key: 'board', main: '{scheme}://{host}{/base*}/forum-{boardId}-{rest}{/tail*}' },
  { key: 'board', main: '{scheme}://{host}{/base*}/archiver/fid-{boardId}.html' },
  { key: 'board', main: '{scheme}://{host}{/base*}/archiver/?fid-{boardId}.html' },
  { key: 'site', main: '{scheme}://{host}{/base*}/archiver{/tail*}' },
  { key: 'site', main: '{scheme}://{host}{/base*}/{script}' },
  { key: 'site', main: '{scheme}://{host}{/base*}/' },
])

export const discuzFeeds = defineFeedUrls('discuz', feeds, { checks })

export const discuzPages = definePageUrls(pages, { checks })

export const discuz = definePlatform({
  feeds: discuzFeeds,
  pages: discuzPages,
})

export const discuzLegacyFeeds = defineFeedUrls('discuz', legacyFeeds, { checks })

export const discuzLegacyPages = definePageUrls(pages, { checks })

export const discuzLegacy = definePlatform({
  feeds: discuzLegacyFeeds,
  pages: discuzLegacyPages,
})
