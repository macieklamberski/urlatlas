import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { alphanumericOrHyphenRegex } from '../utils/urls.js'

const hosts = { tenants: ['newswire.com'] }

// The content types a newsroom lists its items under, each the last segment of its feed.
const contentTypeRegex = /^(?:news|pr|social|image|video|audio|event)$/i

const checks = { contentType: contentTypeRegex }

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

// A newsroom lists its items by beat, named in letters, digits and hyphens, and by content type.
// Any other page is the newsroom's.
const pages = pageRows([
  {
    key: 'beat',
    main: '{scheme}://{host}/browse/beat/{beat}',
    checks: { beat: alphanumericOrHyphenRegex },
  },
  { key: 'contentType', main: '{scheme}://{host}/browse/{contentType}' },
  { key: 'newsroom', main: '{scheme}://{host}/{*}' },
])

export const newswire = {
  hosts,
  feeds: defineFeedUrls('newswire', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks, isFallThrough: true }),
} satisfies Platform
