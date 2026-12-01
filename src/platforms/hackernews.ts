import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['news.ycombinator.com'] }

const feeds = feedRows([
  { key: 'front', main: 'https://news.ycombinator.com/rss' },
  { key: 'show', main: 'https://news.ycombinator.com/showrss' },
  // The front page ranking at 300 stories, against 30 in `/rss`.
  { key: 'front-full', main: 'https://news.ycombinator.com/bigrss' },
])

const pages = pageRows([
  {
    key: 'show',
    main: 'https://news.ycombinator.com/show',
    aliases: ['https://news.ycombinator.com/shownew'],
  },
  { key: 'home', main: 'https://news.ycombinator.com{/tail*}' },
])

export const hackernewsFeeds = defineFeedUrls('hackernews', feeds)

export const hackernewsPages = definePageUrls(pages)

export const hackernews = definePlatform({
  hosts,
  feeds: hackernewsFeeds,
  pages: hackernewsPages,
})
