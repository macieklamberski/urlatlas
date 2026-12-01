import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['togetter.com', 'www.togetter.com'] }

const feeds = feedRows([
  { key: 'news', main: 'https://togetter.com/rss/news' },
  { key: 'hot', main: 'https://togetter.com/rss/hot' },
  { key: 'recent', main: 'https://togetter.com/rss/recent' },
  // A curator's feed moved to posfie.com, and the togetter.com one redirects there with a 301.
  {
    key: 'curator',
    main: 'https://posfie.com/@{username}/rss',
    aliases: ['https://togetter.com/rss/id/{username}'],
  },
])

const pages = pageRows([
  { key: 'user', main: 'https://togetter.com/id/{username}{/tail*}' },
  { key: 'recent', main: 'https://togetter.com/recent{/tail*}' },
  { key: 'home', main: 'https://togetter.com{/tail*}' },
])

export const togetterFeeds = defineFeedUrls('togetter', feeds)

export const togetterPages = definePageUrls(pages)

export const togetter = definePlatform({
  hosts,
  feeds: togetterFeeds,
  pages: togetterPages,
})
