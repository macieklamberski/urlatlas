import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['purot.net'] }

// The wiki's changes come first, so its feeds are not read as the feeds of a page named all.
const feeds = feedRows([
  { key: 'recent-changes', main: '{scheme}://{host}/changes/all?mode=rss' },
  { key: 'recent-page-changes', main: '{scheme}://{host}/changes/all?mode=rss&messages=0' },
  { key: 'recent-discussions', main: '{scheme}://{host}/changes/all?mode=rss&pages=0' },
  { key: 'page-changes', main: '{scheme}://{host}/changes/{page}?mode=rss&messages=0' },
  { key: 'page-discussions', main: '{scheme}://{host}/changes/{page}?mode=rss&pages=0' },
  { key: 'page-activity', main: '{scheme}://{host}/changes/{page}?mode=rss' },
  // A real user's profile feeds hold that user's own changes. Only a missing user's feeds list
  // every user's profile changes.
  {
    key: 'user-changes',
    main: '{scheme}://{host}/changes/profile/{user}?mode=rss&messages=0',
  },
  {
    key: 'user-discussions',
    main: '{scheme}://{host}/changes/profile/{user}?mode=rss&pages=0',
  },
  { key: 'user-activity', main: '{scheme}://{host}/changes/profile/{user}?mode=rss' },
])

const pages = pageRows([{ key: 'wiki', main: '{scheme}://{wiki}.{domain}{/tail*}' }])

export const purotFeeds = defineFeedUrls('purot', feeds, { hosts })

export const purotPages = definePageUrls(pages, { hosts })

export const purot = definePlatform({
  hosts,
  feeds: purotFeeds,
  pages: purotPages,
})
