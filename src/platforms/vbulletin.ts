import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex, htmlFileRegex, phpFileRegex } from '../utils/urls.js'

const checks = { forumId: digitsRegex, version: digitsRegex }

// `vbulletinLegacy` serves vBulletin 3 and 4 on `external.php`, `vbulletin` vBulletin 5 and later
// on `external`, each with its own spelling of the type. A forum on any host is known only by its
// scripts or cookies, so the feeds are built under the forum root and never claimed.
const feeds = feedRows([
  { key: 'forum', main: '{scheme}://{host}{/base*}/external?type=rss2&nodeid={forumId}' },
  { key: 'site', main: '{scheme}://{host}{/base*}/external?type=rss2' },
])

const legacyFeeds = feedRows([
  { key: 'forum', main: '{scheme}://{host}{/base*}/external.php?type=RSS2&forumids={forumId}' },
  { key: 'site', main: '{scheme}://{host}{/base*}/external.php?type=RSS2' },
])

// A friendly URL names a forum as `?{id}-{title}` or `?{id}`, a plain one as `?f={id}`. vBulletin 4
// prints `clientscript/vbulletin-core.js` under the forum root, and vBulletin 5 and 6 print
// `js/header-rollup.js` there. A page without either names the root by its directory.
const pages = pageRows([
  { key: 'forum', main: '{scheme}://{host}{/base*}/forumdisplay.php?f={forumId}' },
  { key: 'forum', main: '{scheme}://{host}{/base*}/forumdisplay.php?{forumId}-{title}' },
  { key: 'forum', main: '{scheme}://{host}{/base*}/forumdisplay.php?{forumId}' },
  { key: 'asset', main: '{scheme}://{host}{/base*}/clientscript/vbulletin-core.js' },
  { key: 'rollup', main: '{scheme}://{host}{/base*}/js/header-rollup.js' },
  { key: 'rollup', main: '{scheme}://{host}{/base*}/js/header-rollup-{version}.js' },
  {
    key: 'script',
    main: '{scheme}://{host}{/base*}/{script}{/tail*}',
    checks: { script: phpFileRegex },
  },
  { key: 'script', main: '{scheme}://{host}{/base*}/{page}', checks: { page: htmlFileRegex } },
  { key: 'script', main: '{scheme}://{host}{/base*}/' },
])

export const vbulletinFeeds = defineFeedUrls('vbulletin', feeds)

export const vbulletinPages = definePageUrls(pages, { checks, lenient: { fixedCase: true } })

export const vbulletin = definePlatform({
  feeds: vbulletinFeeds,
  pages: vbulletinPages,
})

export const vbulletinLegacyFeeds = defineFeedUrls('vbulletin', legacyFeeds)

export const vbulletinLegacyPages = definePageUrls(pages, { checks, lenient: { fixedCase: true } })

export const vbulletinLegacy = definePlatform({
  feeds: vbulletinLegacyFeeds,
  pages: vbulletinLegacyPages,
})
