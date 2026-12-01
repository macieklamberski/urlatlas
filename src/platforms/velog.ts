import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['velog.io', 'www.velog.io'] }

// v2.velog.io serves the same feed at `/rss/@{username}`, which the `{username}` row reads too.
// api.velog.io serves the same bytes as v2.velog.io, so its rows only claim.
const feeds = feedRows([
  { key: 'trending', main: 'https://v2.velog.io/rss', aliases: ['https://api.velog.io/rss'] },
  {
    key: 'posts',
    main: 'https://v2.velog.io/rss/{username}',
    aliases: ['https://api.velog.io/rss/{username}'],
  },
])

const pages = pageRows([
  { key: 'user', main: 'https://velog.io/@{username}{/tail*}' },
  { key: 'home', main: 'https://velog.io{/tail*}' },
])

export const velog = definePlatform({
  hosts,
  feeds: defineFeedUrls('velog', feeds),
  pages: definePageUrls(pages),
})
