import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['libsyn.com'] }
// The feeds and sites hosts name a show by its id in the path and are no show's own host:
// feeds.libsyn.com/rss answers 404.
const showIdHosts = ['feeds.libsyn.com', 'sites.libsyn.com']

const isShowHost = (host: string): boolean => {
  return !isAnyOf(host, showIdHosts)
}

const feeds = defineFeedUrls(
  'libsyn',
  [
    {
      key: 'podcast',
      main: 'https://feeds.libsyn.com/{showId}/rss',
      aliases: ['https://feeds.libsyn.com/{showId}', '{scheme}://{host}/rss'],
    },
    // Where feeds.libsyn.com/{showId}/rss redirects. The destination id is not in the show id.
    {
      key: 'podcast',
      main: 'https://rss.libsyn.com/shows/{showId}/destinations/{destinationId}.xml',
    },
    // The sites host's feed, which on show 45546 redirects to an empty category feed, and the feed
    // cut to its last episodes, as `last100`.
    { key: 'podcast', main: 'https://sites.libsyn.com/{showId}/rss' },
    // Removal candidate: a feed of one setting the reader picks.
    { key: 'podcast', main: 'https://feeds.libsyn.com/{showId}/last{count}' },
    // Removal candidate: a feed of one setting the reader picks.
    { key: 'podcast', main: '{scheme}://{host}/rss/last{count}' },
    { key: 'category', main: '{scheme}://{host}/rss/category/{category}' },
    { key: 'category', main: 'https://sites.libsyn.com/{showId}/rss/category/{category}' },
  ],
  // A show id is digits.
  {
    hosts: { tenants: hosts.tenants },
    checks: { showId: digitsRegex, host: isShowHost },
  },
)

export const libsyn = {
  hosts,
  feeds,
} satisfies Platform
