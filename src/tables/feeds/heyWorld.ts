import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([{ key: 'blog', main: '{scheme}://world.hey.com/{username}/feed.atom' }])

export const heyWorld = defineFeedUrls('hey-world', feeds)
