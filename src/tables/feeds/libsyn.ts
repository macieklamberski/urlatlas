import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/libsyn.js'

// A row that takes more values sits above the ones that take fewer, since a build takes the first
// row its values fill.
const feeds = feedRows([
  // A build given a destination takes this row, and a read takes the one below `/rss`.
  {
    key: 'podcast',
    main: '{scheme}://feeds.libsyn.com/{showId}/{destination}',
    isBuildOnly: true,
  },
  // Where feeds.libsyn.com/{showId}/rss redirects. The destination id is not in the show id.
  {
    key: 'podcast',
    main: '{scheme}://rss.libsyn.com/shows/{showId}/destinations/{destinationId}.xml',
  },
  // Removal candidate: a feed of one setting the reader picks.
  // The feed cut to its last episodes, as `last100`.
  { key: 'podcast', main: '{scheme}://feeds.libsyn.com/{showId}/last{count}' },
  {
    key: 'podcast',
    main: '{scheme}://feeds.libsyn.com/{showId}/rss',
    aliases: ['{scheme}://feeds.libsyn.com/{showId}'],
  },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'podcast', main: '{scheme}://{host}/rss/last{count}' },
  // The show's own host, which names no show id.
  { key: 'podcast', main: '{scheme}://{host}/rss' },
  // The sites host's feed, which on show 45546 redirects to an empty category feed.
  { key: 'podcast', main: '{scheme}://sites.libsyn.com/{showId}/rss' },
  // The show's feed at a destination it names, as `playerfm` or `spotify`. A show can serve this
  // feed and none at `/rss`, so it is no alias of that one.
  { key: 'podcast', main: '{scheme}://feeds.libsyn.com/{showId}/{destination}' },
  { key: 'category', main: '{scheme}://{host}/rss/category/{category}' },
  { key: 'category', main: '{scheme}://sites.libsyn.com/{showId}/rss/category/{category}' },
])

export const libsyn = defineFeedUrls('libsyn', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})
