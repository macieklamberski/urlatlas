import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  { key: 'plugins', main: '{scheme}://community.obsidian.md/plugins/feed.xml' },
  { key: 'themes', main: '{scheme}://community.obsidian.md/themes/feed.xml' },
  { key: 'plugin', main: '{scheme}://community.obsidian.md/plugins/{plugin}/feed.xml' },
  { key: 'theme', main: '{scheme}://community.obsidian.md/themes/{theme}/feed.xml' },
  { key: 'user', main: '{scheme}://community.obsidian.md/users/{user}/feed.xml' },
  { key: 'category', main: '{scheme}://community.obsidian.md/categories/{category}/feed.xml' },
])

export const obsidianCommunity = defineFeedUrls('obsidian-community', feeds, {
  lenient: { trailingSlash: true, hostWww: false },
})
