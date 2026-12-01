import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { alphanumericOrHyphenRegex } from '../utils/urls.js'

const hosts = { tenant: ['newswire.com'] }

const feeds = feedRows([
  { key: 'beat', main: '{scheme}://{host}/browse/rss/beat/{beat}' },
  { key: 'news', main: '{scheme}://{host}/browse/rss/news' },
  { key: 'press-releases', main: '{scheme}://{host}/browse/rss/pr' },
  { key: 'social', main: '{scheme}://{host}/browse/rss/social' },
  { key: 'images', main: '{scheme}://{host}/browse/rss/image' },
  { key: 'videos', main: '{scheme}://{host}/browse/rss/video' },
  { key: 'audio', main: '{scheme}://{host}/browse/rss/audio' },
  { key: 'events', main: '{scheme}://{host}/browse/rss/event' },
  // The social posts from one network, which no newsroom page names.
  { key: 'social-network', main: '{scheme}://{host}/browse/rss/social/{network}' },
  { key: 'newsroom', main: '{scheme}://{host}/browse/rss' },
])

// A newsroom lists its items by beat, named in letters, digits and hyphens, and by content type,
// each the last segment of its feed. Any other page is the newsroom's.
const pages = pageRows([
  {
    key: 'beat',
    main: '{scheme}://{newsroom}.{domain}/browse/beat/{beat}',
    checks: { beat: alphanumericOrHyphenRegex },
  },
  { key: 'news', main: '{scheme}://{newsroom}.{domain}/browse/news' },
  { key: 'pr', main: '{scheme}://{newsroom}.{domain}/browse/pr' },
  { key: 'social', main: '{scheme}://{newsroom}.{domain}/browse/social' },
  { key: 'image', main: '{scheme}://{newsroom}.{domain}/browse/image' },
  { key: 'video', main: '{scheme}://{newsroom}.{domain}/browse/video' },
  { key: 'audio', main: '{scheme}://{newsroom}.{domain}/browse/audio' },
  { key: 'event', main: '{scheme}://{newsroom}.{domain}/browse/event' },
  { key: 'newsroom', main: '{scheme}://{newsroom}.{domain}{/tail*}' },
])

export const newswireFeeds = defineFeedUrls('newswire', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const newswirePages = definePageUrls(pages, { hosts, lenient: { trailingSlash: true } })

export const newswire = definePlatform({
  hosts,
  feeds: newswireFeeds,
  pages: newswirePages,
})
