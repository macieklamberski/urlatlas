import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { hexRegex } from '../utils/urls.js'

const hosts = { exact: ['creators.spotify.com'] }

// A station id is hex, and a word in its place answers 404.
const checks = { stationId: hexRegex }

const feeds = feedRows([{ key: 'podcast', main: 'https://anchor.fm/s/{stationId}/podcast/rss' }])

// A show's page and its episodes sit under the show's slug, on either path.
const pages = pageRows([
  {
    key: 'show',
    main: 'https://creators.spotify.com/pod/show/{show}{/tail*}',
    aliases: ['https://creators.spotify.com/pod/profile/{show}{/tail*}'],
  },
  // A show page links its feed, and its alternate link names the station without `/s/`, which
  // answers with HTML.
  {
    key: 'station',
    main: 'https://anchor.fm/s/{stationId}/podcast/rss',
    aliases: ['https://anchor.fm/{stationId}/podcast/rss'],
  },
])

export const spotifyForCreatorsFeeds = defineFeedUrls('spotify-for-creators', feeds, {
  checks,
  lenient: { trailingSlash: true },
})

export const spotifyForCreatorsPages = definePageUrls(pages, {
  checks,
  lenient: { trailingSlash: true },
})

export const spotifyForCreators = definePlatform({
  hosts,
  feeds: spotifyForCreatorsFeeds,
  pages: spotifyForCreatorsPages,
})
