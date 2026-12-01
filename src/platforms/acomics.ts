import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['acomics.ru', 'www.acomics.ru'] }

const feeds = feedRows([
  { key: 'issues', main: 'https://acomics.ru/~{comic}/rss' },
  { key: 'subscriptions', main: 'https://acomics.ru/-{username}/rss' },
])

const pages = pageRows([
  { key: 'comic', main: 'https://acomics.ru/~{comic}{/tail*}' },
  { key: 'user', main: 'https://acomics.ru/-{username}{/tail*}' },
])

export const acomicsFeeds = defineFeedUrls('acomics', feeds)

export const acomicsPages = definePageUrls(pages)

export const acomics = definePlatform({
  hosts,
  feeds: acomicsFeeds,
  pages: acomicsPages,
})
