import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['royalroad.com', 'www.royalroad.com'] }

const checks = { fictionId: digitsRegex }

// The fiction page advertises /syndication/{id}. The chapter page links /fiction/syndication/{id},
// which serves the same feed. A `count` only caps how many chapters the feed lists.
const feeds = feedRows([
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'fiction',
    main: 'https://www.royalroad.com/syndication/{fictionId}?count={count}',
  },
  {
    key: 'fiction',
    main: 'https://www.royalroad.com/syndication/{fictionId}',
    aliases: ['https://www.royalroad.com/fiction/syndication/{fictionId}'],
  },
])

// A chapter URL sits under its fiction, so it carries the fiction id too.
const pages = urlRows([
  { key: 'fiction', main: 'https://www.royalroad.com/fiction/{fictionId}{/tail*}' },
])

export const royalroad = definePlatform({
  hosts,
  feeds: defineFeedUrls('royalroad', feeds, { checks }),
  pages: definePageUrls(pages, { checks, lenient: { textCase: true } }),
})
