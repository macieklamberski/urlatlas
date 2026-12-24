import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A user's deviations serve the same items with or without the sort and meta terms, under
// `type=gallery`, without a type and as `gallery:{username}`. `q=journal:{username}` serves the
// site-wide Popular feed, as the tag and daily deviations feeds do, so those are claimed only.
const feeds = feedRows([
  // A folder feed serves the same items without a type. Its rows come first, since the
  // `gallery:{username}` row below takes a folder path too.
  {
    key: 'gallery',
    main: '{scheme}://backend.deviantart.com/rss.xml?type=deviation&q=gallery:{username}/{folderId}',
    aliases: ['{scheme}://backend.deviantart.com/rss.xml?q=gallery:{username}/{folderId}'],
  },
  {
    key: 'deviations',
    main: '{scheme}://backend.deviantart.com/rss.xml?type=deviation&q=by:{username} sort:time meta:all',
    aliases: [
      '{scheme}://backend.deviantart.com/rss.xml?type=deviation&q=by:{username}',
      '{scheme}://backend.deviantart.com/rss.xml?type=gallery&q=by:{username}',
      '{scheme}://backend.deviantart.com/rss.xml?q=by:{username}',
      '{scheme}://backend.deviantart.com/rss.xml?q=gallery:{username}',
    ],
  },
  {
    key: 'favorites',
    main: '{scheme}://backend.deviantart.com/rss.xml?type=deviation&q=favby:{username}',
    aliases: ['{scheme}://backend.deviantart.com/rss.xml?q=favby:{username}'],
  },
  {
    key: 'tag',
    main: '{scheme}://backend.deviantart.com/rss.xml?type=deviation&q=tag:{tag}',
    aliases: ['{scheme}://backend.deviantart.com/rss.xml?q=tag:{tag}'],
  },
  {
    key: 'journal',
    main: '{scheme}://backend.deviantart.com/rss.xml?type=journal&q=by:{username}',
  },
  {
    key: 'daily-deviations',
    main: '{scheme}://backend.deviantart.com/rss.xml?q=special:dd',
    // Returns the same deviations as the main URL, in another order.
    aliases: ['{scheme}://backend.deviantart.com/rss.xml?type=deviation&q=special:dd'],
  },
])

export const deviantart = defineFeedUrls('deviantart', feeds)
