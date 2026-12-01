import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['hearthis.at', 'www.hearthis.at'] }

const feeds = feedRows([
  { key: 'new-tracks', main: 'https://hearthis.at/new_tracks.rss' },
  {
    key: 'tracks',
    main: 'https://hearthis.at/{username}/podcast/',
    aliases: [
      // The same feed, byte for byte, under a second spelling.
      'https://hearthis.at/{username}/podcast.xml',
    ],
  },
  // The same tracks as a plain list, with no audio enclosures.
  { key: 'track-list', main: 'https://hearthis.at/{username}/rss/' },
  // A set's feed, which its page links. The set id is not in the page URL. Any one segment after
  // `podcast/`, such as `feed/` or `.rss/`, serves the same items.
  {
    key: 'set',
    main: 'https://hearthis.at/set/{setId}/podcast/',
    aliases: ['https://hearthis.at/set/{setId}/podcast/{spelling}/'],
  },
])

const pages = pageRows([{ key: 'profile', main: 'https://hearthis.at/{username}{/tail*}' }])

export const hearthisFeeds = defineFeedUrls('hearthis', feeds, { lenient: { trailingSlash: true } })

export const hearthisPages = definePageUrls(pages)

export const hearthis = definePlatform({
  hosts,
  feeds: hearthisFeeds,
  pages: hearthisPages,
})
