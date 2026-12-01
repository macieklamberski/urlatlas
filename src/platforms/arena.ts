import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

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

// The API gives the `medium_` rendition of an avatar, and the same path serves `large_`. An
// avatar URL ends in a bare cache key, as `?1496713662`, which `{+file}` keeps as written.
// A profile without an avatar shows the site's share image.
const favicons = faviconRows([
  { key: 'placeholder', main: 'https://www.are.na/og-image.png' },
  {
    key: 'api',
    main: 'https://api.are.na/v2/channels/{channel}?per=1',
    isBuildOnly: true,
    pointers: ['/user/avatar_image/display'],
  },
  {
    key: 'icon',
    main: 'https://static.avatars.are.na/{id}/large_{+file}',
    aliases: ['https://static.avatars.are.na/{id}/medium_{+file}'],
  },
])

export const arena = definePlatform({
  hosts,
  feeds: defineFeedUrls('arena', feeds),
  pages: definePageUrls(pages),
  favicons: defineFaviconUrls('arena', favicons),
})
