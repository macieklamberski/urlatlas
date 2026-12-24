import { startsWithAnyOf } from 'trousse'
import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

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

// FeedBurner reads no parameter of a feed URL, so every one is dropped.
const table = defineFeedUrls('feedburner', feeds, { isQueryKept: false })

// A path that starts with `~` is a click-through link to a post, as `/~r/{feed}/~3/{id}`. It is
// no feed, and it still moves to the main host as every FeedBurner URL does.
const getFeedHint: typeof table.getFeedHint = (url, options) => {
  const [segment] = table.readUrl(url, options)?.values.path ?? []

  if (!segment || startsWithAnyOf(segment, '~')) {
    return
  }

  return table.getFeedHint(url, options)
}

export const feedburner = { ...table, getFeedHint } as const
