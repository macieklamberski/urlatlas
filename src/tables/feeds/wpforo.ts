import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

const checks = { forumId: digitsRegex, topicId: digitsRegex }

// A board runs on any domain, so its feeds are built here but not claimed. The query alone names
// the feed: a forum page links its feed on its own address, and the board root serves the same one.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/?type=rss2&forum=g&topic=g',
    aliases: ['{scheme}://{host}{/base*}/?type=rss2&topic=g'],
  },
  { key: 'topics', main: '{scheme}://{host}{/base*}/?type=rss2&forum=g' },
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/?type=rss2&forum={forumId}&topic=0',
  },
  {
    key: 'topic',
    main: '{scheme}://{host}{/base*}/?type=rss2&forum={forumId}&topic={topicId}',
  },
  // A caller that has one id, and a feed URL that carries one.
  { key: 'topic', main: '{scheme}://{host}{/base*}/?type=rss2&topic={topicId}' },
  { key: 'forum', main: '{scheme}://{host}{/base*}/?type=rss2&forum={forumId}' },
])

export const wpforo = defineFeedUrls('wpforo', feeds, { checks })
