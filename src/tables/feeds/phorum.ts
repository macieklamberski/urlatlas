import { defineFeedUrls, withFeedBuildHooks } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const rssSettingRegex = /(?:,|%2c)type=rss(?==?(?:&|#|$))=?/i

// A forum runs on its own domain, so its feeds are built here but not claimed. Forum 0 is the
// whole site. `forum` holds new topics, and `forum-replies` the replies too.
const feeds = feedRows([
  { key: 'site', main: '{scheme}://{host}{/base*}/feed.php?0' },
  { key: 'thread', main: '{scheme}://{host}{/base*}/feed.php?{forumId},{threadId}' },
  { key: 'forum', main: '{scheme}://{host}{/base*}/feed.php?{forumId}' },
  {
    key: 'forum-replies',
    main: '{scheme}://{host}{/base*}/feed.php?{forumId}',
    isBuildOnly: true,
  },
])

// Phorum writes its settings behind the ids with commas, as `?5,type=rss`, which no template can
// say. The address without them serves the same feed.
const composeUrl = (url: string, key: string): string => {
  const settings = key === 'forum-replies' ? 'replies=1,type=rss' : 'type=rss'

  return `${url},${settings}`
}

const stripRssSetting = (url: string): string => {
  return url.replace(rssSettingRegex, '')
}

const table = defineFeedUrls('phorum', feeds)
const settingsTable: typeof table = {
  ...table,
  getFeedHint: (url, options) => table.getFeedHint(stripRssSetting(url), options),
  getMainFeedUrl: (url, options) => table.getMainFeedUrl(stripRssSetting(url), options),
  readUrl: (url, options) => table.readUrl(stripRssSetting(url), options),
}

export const phorum = withFeedBuildHooks(settingsTable, { url: composeUrl })
