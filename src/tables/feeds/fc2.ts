import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, options } from '../pages/fc2.js'

const feeds = feedRows([
  { key: 'comments', main: '{scheme}://{host}/?xml&comment' },
  { key: 'trackbacks', main: '{scheme}://{host}/?xml&trackback' },
  // The posts narrowed to one category or one tag. Their pages link only the posts feed.
  { key: 'category', main: '{scheme}://{host}/?xml&category={category}' },
  { key: 'tag', main: '{scheme}://{host}/?xml&utag={tag}' },
  { key: 'posts', main: '{scheme}://{host}/?xml' },
])

export const fc2 = defineFeedUrls('fc2', feeds, { ...options, checks })
