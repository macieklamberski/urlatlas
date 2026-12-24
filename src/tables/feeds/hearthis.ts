import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  { key: 'new-tracks', main: '{scheme}://hearthis.at/new_tracks.rss' },
  {
    key: 'tracks',
    main: '{scheme}://hearthis.at/{username}/podcast/',
    aliases: [
      // The same feed, byte for byte, under a second spelling.
      '{scheme}://hearthis.at/{username}/podcast.xml',
    ],
  },
  // The same tracks as a plain list, with no audio enclosures.
  { key: 'track-list', main: '{scheme}://hearthis.at/{username}/rss/' },
  // A set's feed, which its page links. The set id is not in the page URL. Any one segment after
  // `podcast/`, such as `feed/` or `.rss/`, serves the same items.
  {
    key: 'set',
    main: '{scheme}://hearthis.at/set/{setId}/podcast/',
    aliases: ['{scheme}://hearthis.at/set/{setId}/podcast/{spelling}/'],
  },
])

export const hearthis = defineFeedUrls('hearthis', feeds, { lenient: { trailingSlash: true } })
