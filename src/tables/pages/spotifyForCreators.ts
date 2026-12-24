import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { hexRegex } from '../../utils/urls.js'

// The show pages moved from anchor.fm to podcasters.spotify.com and then to
// creators.spotify.com, and each older host redirects a show's page to the next.
export const hosts = { exact: ['creators.spotify.com', 'podcasters.spotify.com', 'anchor.fm'] }

// A station id is hex, and a word in its place answers 404.
export const checks = { stationId: hexRegex }

const pages = urlRows([
  // A show page links its feed, and its alternate link names the station without `/s/`, which
  // answers with HTML. It comes before the show row, which reads any anchor.fm path.
  {
    key: 'station',
    main: '{scheme}://anchor.fm/s/{stationId}/podcast/rss',
    aliases: ['{scheme}://anchor.fm/{stationId}/podcast/rss'],
  },
  // A show's page and its episodes sit under the show's slug, on either path. The anchor.fm page
  // of a show and its episodes redirect there, probed 2026-12-06.
  {
    key: 'show',
    main: '{scheme}://creators.spotify.com/pod/show/{show}{/tail*}',
    aliases: [
      '{scheme}://creators.spotify.com/pod/profile/{show}{/tail*}',
      '{scheme}://podcasters.spotify.com/pod/show/{show}{/tail*}',
      '{scheme}://podcasters.spotify.com/pod/profile/{show}{/tail*}',
      '{scheme}://anchor.fm/{show}{/tail*}',
    ],
  },
])

/** @deprecated Spotify for Creators pages redirect to open.spotify.com, which links no feed. */
export const spotifyForCreators = definePageUrls(pages, {
  checks,
  lenient: { trailingSlash: true, textCase: true },
})
