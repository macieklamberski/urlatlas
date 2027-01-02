import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/photo35.js'

// The id of a user is only in the markup of their page. Every host serves the same posts.
const feeds = feedRows([
  {
    key: 'user',
    main: '{scheme}://35photo.pro/rss/user_{userId}.xml',
    aliases: ['{scheme}://{host}/rss/user_{userId}.xml'],
  },
  {
    key: 'community',
    main: '{scheme}://35photo.pro/rss/community_{communityId}.xml',
    aliases: ['{scheme}://{host}/rss/community_{communityId}.xml'],
  },
  {
    key: 'photo-of-the-day',
    main: '{scheme}://35photo.pro/rss/photo_day.xml',
    aliases: ['{scheme}://{host}/rss/photo_day.xml'],
  },
  {
    key: 'new-photos',
    main: '{scheme}://35photo.pro/rss/photo_new.xml',
    aliases: ['{scheme}://{host}/rss/photo_new.xml', '{scheme}://{host}/rss/'],
  },
])

export const photo35 = defineFeedUrls('35photo', feeds, {
  hosts,
  lenient: { trailingSlash: true },
  isQueryKept: false,
})
