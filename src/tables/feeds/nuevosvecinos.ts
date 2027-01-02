import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/nuevosvecinos.js'

const feeds = feedRows([
  { key: 'forum', main: '{scheme}://www.nuevosvecinos.com/{community}/rssforo' },
  { key: 'activity', main: '{scheme}://www.nuevosvecinos.com/{community}/rssactividad' },
  { key: 'thread', main: '{scheme}://www.nuevosvecinos.com/{community}/mensajerss/{threadId}' },
])

// Some links write `RSSForo` and `mensajeRSS`, and the server reads every letter case.
export const nuevosvecinos = defineFeedUrls('nuevosvecinos', feeds, {
  hosts,
  lenient: { valueCase: ['community'], textCase: true, trailingSlash: true },
})
