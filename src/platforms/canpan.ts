import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['blog.canpan.info'] }

const feeds = feedRows([
  { key: 'posts', main: 'https://blog.canpan.info/{blog}/index2_0.xml', format: 'rss' },
  { key: 'posts', main: 'https://blog.canpan.info/{blog}/index1_0.rdf', format: 'rdf' },
])

const pages = pageRows([{ key: 'blog', main: 'https://blog.canpan.info/{blog}{/tail*}' }])

export const canpanFeeds = defineFeedUrls('canpan', feeds)

export const canpanPages = definePageUrls(pages)

export const canpan = definePlatform({
  hosts,
  feeds: canpanFeeds,
  pages: canpanPages,
})
