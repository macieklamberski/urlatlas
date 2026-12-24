import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/fireside.js'

const feeds = feedRows([
  {
    key: 'podcast',
    main: '{scheme}://feeds.fireside.fm/{slug}/rss',
    format: 'rss',
    // `/rss` on a show's own host answers 301 to its feed on feeds.fireside.fm under the same
    // slug, 3 of 3 shows probed. The host spelling builds the feed from a show page.
    aliases: ['{scheme}://{slug}.fireside.fm/rss', '{scheme}://{host}/rss'],
  },
  { key: 'podcast', main: '{scheme}://{host}/json', format: 'json' },
  { key: 'tag', main: '{scheme}://{host}/tags/{tag}/rss' },
  { key: 'blog', main: '{scheme}://{host}/articles/rss' },
])

export const fireside = defineFeedUrls('fireside', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})
