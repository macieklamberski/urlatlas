import { hosts } from '../pages/captivate.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// The feed URL without the trailing slash answers 301.
const feeds = feedRows([
  {
    key: 'podcast',
    main: '{scheme}://feeds.captivate.fm/{slug}/',
    aliases: [
      // `/feed` on a show's own host answers 302 to its feed on feeds.captivate.fm under the same
      // slug, 6 of 6 shows probed.
      '{scheme}://{slug}.captivate.fm/feed',
    ],
  },
  // Every show serves its newest episode alone at `latest`. A network's feed sits under `n`, and
  // a collection of a show's episodes under its own name, so the collection row comes last.
  { key: 'latest', main: '{scheme}://feeds.captivate.fm/{slug}/latest/' },
  { key: 'network', main: '{scheme}://feeds.captivate.fm/n/{network}/' },
  { key: 'collection', main: '{scheme}://feeds.captivate.fm/{slug}/{collection}/' },
  // A private feed for one listener, under tokens no page gives, is claimed and never built.
  { key: 'private', main: '{scheme}://private.captivate.fm/{show}/{listener}' },
])

export const captivate = defineFeedUrls('captivate', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})
