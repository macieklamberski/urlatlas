import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenant: ['exblog.jp'] }

const checks = { category: digitsRegex }

const feeds = feedRows([
  { key: 'category', main: '{scheme}://{host}/i{category}/index.xml', format: 'rss' },
  { key: 'category', main: '{scheme}://{host}/i{category}/atom.xml', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/index.xml', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/atom.xml', format: 'atom' },
])

const pages = pageRows([
  { key: 'category', main: '{scheme}://{blog}.{domain}/i{category}{/tail*}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
])

export const exblogFeeds = defineFeedUrls('exblog', feeds, { hosts, checks })

export const exblogPages = definePageUrls(pages, { hosts, checks })

export const exblog = definePlatform({
  hosts,
  feeds: exblogFeeds,
  pages: exblogPages,
})
