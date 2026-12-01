import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['are.na', 'www.are.na'] }

// `/editorial/feed/rss` reads before `/{username}/feed/rss`, so it reads as the editorial feed.
const feeds = feedRows([
  { key: 'editorial', main: 'https://www.are.na/editorial/feed/rss' },
  { key: 'profile', main: 'https://www.are.na/{username}/feed/rss' },
  { key: 'channel', main: 'https://www.are.na/{username}/{channel}/feed/rss' },
])

// The profile feed sits at /{username}/feed/rss, so `/alice/feed` reads as the profile above the
// channel row. Any other profile view, such as `/alice/followers`, reads as a channel.
const pages = pageRows([
  { key: 'editorial', main: 'https://www.are.na/editorial{/tail*}' },
  { key: 'profile', main: 'https://www.are.na/{username}/feed{/tail*}' },
  { key: 'channel', main: 'https://www.are.na/{username}/{channel}{/tail*}' },
  { key: 'profile', main: 'https://www.are.na/{username}{/tail*}' },
])

export const arena = definePlatform({
  hosts,
  feeds: defineFeedUrls('arena', feeds),
  pages: definePageUrls(pages),
})
