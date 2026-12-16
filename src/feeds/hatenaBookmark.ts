import { checks } from '../pages/hatenaBookmark.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// A search feed carries the filters its page carries into its own feed link, and drops `page` and
// anything else.
// A site feed carries the site's whole path, and answers the same with or without a trailing slash.
const feeds = feedRows([
  {
    key: 'hot',
    main: 'https://b.hatena.ne.jp/hotentry.rss',
    aliases: ['https://b.hatena.ne.jp/hotentry/all.rss'],
  },
  { key: 'hot-category', main: 'https://b.hatena.ne.jp/hotentry/{category}.rss' },
  {
    key: 'new',
    main: 'https://b.hatena.ne.jp/entrylist.rss',
    aliases: ['https://b.hatena.ne.jp/entrylist/all.rss'],
  },
  { key: 'new-category', main: 'https://b.hatena.ne.jp/entrylist/{category}.rss' },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: 'https://b.hatena.ne.jp/q/{query}?mode=rss{&target,sort,users,date_range,safe}',
  },
  { key: 'user-tag', main: 'https://b.hatena.ne.jp/{username}/bookmark.rss?tag={tag}' },
  { key: 'bookmarks', main: 'https://b.hatena.ne.jp/{username}/bookmark.rss' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'site', main: 'https://b.hatena.ne.jp/site{/site*}?mode=rss&sort={sort}' },
  { key: 'site', main: 'https://b.hatena.ne.jp/site{/site*}?mode=rss' },
])

export const hatenaBookmark = defineFeedUrls('hatena-bookmark', feeds, {
  checks,
  lenient: { trailingSlash: true },
})
