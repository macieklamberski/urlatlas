import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['hearthis.at', 'www.hearthis.at'] }

// The player serves on app.hearthis.at and on the site's hosts.
const playerHosts = { exact: ['hearthis.at', 'www.hearthis.at', 'app.hearthis.at'] }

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

// A segment behind a track's id only colours the player. A set's id is `{set}-{user}` on a carrier
// and the bare set id in the embed dialog, and both play the same set. The player answers the
// route words in any case.
const embeds = pageRows([
  {
    key: 'track',
    main: 'https://app.hearthis.at/embed/{trackId}/',
    aliases: ['{scheme}://{host}/embed/{trackId}/', '{scheme}://{host}/embed/{trackId}/{theme}/'],
  },
  {
    key: 'set',
    main: 'https://app.hearthis.at/set/{setId}/embed/',
    aliases: ['{scheme}://{host}/set/{setId}/embed/'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const hearthis = definePlatform({
  hosts,
  feeds: defineFeedUrls('hearthis', feeds, { lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
})
