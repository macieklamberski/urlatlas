import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { hexRegex } from '../utils/urls.js'

// The show pages moved from anchor.fm to podcasters.spotify.com and then to
// creators.spotify.com, and each older host redirects a show's page to the next.
const hosts = { exact: ['creators.spotify.com', 'podcasters.spotify.com'] }

// A station id is hex, and a word in its place answers 404.
const checks = { stationId: hexRegex }

const feeds = feedRows([{ key: 'podcast', main: 'https://anchor.fm/s/{stationId}/podcast/rss' }])

const pages = urlRows([
  // A show page links its feed, and its alternate link names the station without `/s/`, which
  // answers with HTML. It comes before the show row, which reads any anchor.fm path.
  {
    key: 'station',
    main: 'https://anchor.fm/s/{stationId}/podcast/rss',
    aliases: ['https://anchor.fm/{stationId}/podcast/rss'],
  },
  // A show's page and its episodes sit under the show's slug, on either path. The anchor.fm page
  // of a show and its episodes redirect there, probed 2026-12-06.
  {
    key: 'show',
    main: 'https://creators.spotify.com/pod/show/{show}{/tail*}',
    aliases: [
      'https://creators.spotify.com/pod/profile/{show}{/tail*}',
      'https://podcasters.spotify.com/pod/show/{show}{/tail*}',
      'https://podcasters.spotify.com/pod/profile/{show}{/tail*}',
      'https://anchor.fm/{show}{/tail*}',
    ],
  },
])

export const spotifyForCreators = definePlatform({
  hosts,
  feeds: defineFeedUrls('spotify-for-creators', feeds, {
    checks,
    lenient: { trailingSlash: true },
  }),
  pages: definePageUrls(pages, { checks, lenient: { trailingSlash: true, textCase: true } }),
})
