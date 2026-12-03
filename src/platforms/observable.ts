import { defineTable } from 'urlmason'
import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { hexRegex, wordDotOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['observablehq.com', 'www.observablehq.com'] }

const feeds = feedRows([
  { key: 'recent', main: 'https://api.observablehq.com/documents/public.rss' },
  { key: 'trending', main: 'https://api.observablehq.com/documents/trending.rss' },
  {
    key: 'collection',
    main: 'https://api.observablehq.com/collection/@{owner}/{collection}.rss',
  },
  { key: 'notebooks', main: 'https://api.observablehq.com/documents/@{owner}.rss' },
])

// /recent redirects to /public?sort=publish_time and /trending to /public. A collection's live
// address carries a `-` segment.
const pages = pageRows([
  {
    key: 'recent',
    main: 'https://observablehq.com/recent',
    aliases: ['https://observablehq.com/public?sort=publish_time'],
  },
  {
    key: 'trending',
    main: 'https://observablehq.com/trending',
    aliases: ['https://observablehq.com/public?sort={sort}', 'https://observablehq.com/public'],
  },
  {
    key: 'collection',
    main: 'https://observablehq.com/@{owner}/collection/{collection}{/tail*}',
    aliases: ['https://observablehq.com/@{owner}/-/collection/{collection}{/tail*}'],
  },
  { key: 'user', main: 'https://observablehq.com/@{owner}{/tail*}' },
])

const favicons = faviconRows([
  {
    key: 'api',
    main: 'https://api.observablehq.com/user/@{owner}',
    isBuildOnly: true,
    pointers: ['/avatar_url'],
  },
])

// A notebook is named by its owner and slug, or by its id in hex. `@{version}` behind either pins
// one revision, a number or `latest`, so a slug or a version holds no `@`.
const embedChecks = {
  owner: wordDotOrHyphenRegex,
  notebook: wordDotOrHyphenRegex,
  id: hexRegex,
  version: wordDotOrHyphenRegex,
}

// The frame renders the cells named in `cells`, or in `cell` once per cell. `/embed/` answers 301
// to `old.observablehq.com`, which plays it.
const embeds = pageRows([
  {
    key: 'notebook',
    main: 'https://observablehq.com/embed/@{owner}/{notebook}@{version}{?cells,cell}',
  },
  { key: 'notebook', main: 'https://observablehq.com/embed/@{owner}/{notebook}{?cells,cell}' },
  { key: 'notebook', main: 'https://observablehq.com/embed/{id}@{version}{?cells,cell}' },
  { key: 'notebook', main: 'https://observablehq.com/embed/{id}{?cells,cell}' },
])

// A frame keeps no parameter its rows do not name.
const embedOptions = {
  checks: embedChecks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const observable = definePlatform({
  hosts,
  feeds: defineFeedUrls('observable', feeds),
  pages: definePageUrls(pages, { lenient: { trailingSlash: true, textCase: true } }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
  favicons: defineFaviconUrls('observable', favicons),
})
