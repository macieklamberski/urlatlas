import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['royalroad.com', 'www.royalroad.com'] }

const checks = { fictionId: digitsRegex }

// The fiction page advertises /syndication/{id}. The chapter page links /fiction/syndication/{id},
// which serves the same feed. A `count` only caps how many chapters the feed lists.
const feeds = feedRows([
  {
    key: 'fiction',
    main: 'https://www.royalroad.com/syndication/{fictionId}',
    aliases: ['https://www.royalroad.com/fiction/syndication/{fictionId}'],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'fiction',
    main: 'https://www.royalroad.com/syndication/{fictionId}?count={count}',
  },
])

// A chapter URL sits under its fiction, so it carries the fiction id too.
const pages = pageRows([
  { key: 'fiction', main: 'https://www.royalroad.com/fiction/{fictionId}{/tail*}' },
])

export const royalroadFeeds = defineFeedUrls('royalroad', feeds, { checks })

export const royalroadPages = definePageUrls(pages, { checks })

export const royalroad = definePlatform({
  hosts,
  feeds: royalroadFeeds,
  pages: royalroadPages,
})
