import { defineFeedUrls, withFeedBuildHooks } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/photo35.js'

// The id of a user is only in the markup of their page. Each site links its own pages in its feeds.
const feeds = feedRows([
  { key: 'user', main: '{scheme}://{host}/rss/user_{userId}.xml' },
  { key: 'community', main: '{scheme}://{host}/rss/community_{communityId}.xml' },
  { key: 'photo-of-the-day', main: '{scheme}://{host}/rss/photo_day.xml' },
  {
    key: 'new-photos',
    main: '{scheme}://{host}/rss/photo_new.xml',
    aliases: ['{scheme}://{host}/rss/'],
  },
])

// The host each language host redirects to, as `ru.35photo.pro` to `35photo.ru`.
const writeSiteHost = (url: string): string => {
  return url
    .replace('://ru.35photo.pro/', '://35photo.ru/')
    .replace('://en.35photo.pro/', '://35photo.pro/')
    .replace('://en.35photo.ru/', '://35photo.pro/')
}

export const photo35 = withFeedBuildHooks(
  defineFeedUrls('35photo', feeds, {
    hosts,
    defaults: { host: '35photo.pro' },
    lenient: { trailingSlash: true },
    isQueryKept: false,
  }),
  { url: writeSiteHost },
)
