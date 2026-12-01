import { startsWithAnyOf } from 'trousse'
import type { FeedHint } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform, withMethods } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['feeds.feedburner.com', 'feeds2.feedburner.com', 'feedproxy.google.com'] }

// The two older hosts serve the same feeds as feeds.feedburner.com. A feed answers on http and
// on https alike, so the scheme stays the URL's own.
const feeds = feedRows([
  {
    key: 'feed',
    main: '{scheme}://feeds.feedburner.com{/path*}',
    aliases: [
      '{scheme}://feeds2.feedburner.com{/path*}',
      '{scheme}://feedproxy.google.com{/path*}',
    ],
  },
])

const pages = pageRows([])

// FeedBurner reads no parameter of a feed URL, so every one is dropped.
const table = defineFeedUrls('feedburner', feeds, { isQueryKept: false })

// A path that starts with `~` is a click-through link to a post, as `/~r/{feed}/~3/{id}`. It is
// no feed, and it still moves to the main host as every FeedBurner URL does.
const getFeedHint = (url: string): FeedHint | undefined => {
  const [segment] = table.readUrl(url)?.values.path ?? []

  if (!segment || startsWithAnyOf(segment, '~')) {
    return
  }

  return table.getFeedHint(url)
}

export const feedburnerFeeds = withMethods(table, { getFeedHint })

export const feedburnerPages = definePageUrls(pages)

export const feedburner = definePlatform({
  hosts,
  feeds: feedburnerFeeds,
  pages: feedburnerPages,
})
