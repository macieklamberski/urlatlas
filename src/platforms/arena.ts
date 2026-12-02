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

// The views of a profile read as the profile above the channel row, so `/alice/followers` names no
// channel. The profile feed sits at /{username}/feed/rss, so `feed` is one of them.
const pages = pageRows([
  { key: 'editorial', main: 'https://www.are.na/editorial{/tail*}' },
  {
    key: 'profile',
    main: 'https://www.are.na/{username}/feed{/tail*}',
    aliases: [
      'https://www.are.na/{username}/all{/tail*}',
      'https://www.are.na/{username}/blocks{/tail*}',
      'https://www.are.na/{username}/channels{/tail*}',
      'https://www.are.na/{username}/followers{/tail*}',
      'https://www.are.na/{username}/following{/tail*}',
      'https://www.are.na/{username}/groups{/tail*}',
      'https://www.are.na/{username}/index{/tail*}',
      'https://www.are.na/{username}/table{/tail*}',
    ],
  },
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
  pages: definePageUrls(pages, { lenient: { fixedCase: true } }),
  favicons: defineFaviconUrls('arena', favicons),
})
