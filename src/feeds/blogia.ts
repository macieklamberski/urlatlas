import { hosts } from '../pages/blogia.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/feed.xml' },
  { key: 'comments', main: '{scheme}://{host}/comentarios.xml' },
])

export const blogia = defineFeedUrls('blogia', feeds, { hosts })
