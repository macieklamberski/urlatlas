import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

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

export const observableFeeds = defineFeedUrls('observable', feeds)

export const observablePages = definePageUrls(pages, { lenient: { trailingSlash: true } })

export const observableFavicons = defineFaviconUrls('observable', favicons)

export const observable = definePlatform({
  hosts,
  feeds: observableFeeds,
  pages: observablePages,
  favicons: observableFavicons,
})
