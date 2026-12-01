import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex, wordRegex } from '../utils/urls.js'

const hosts = { exact: ['mypaper.pchome.com.tw', 'mypaper.m.pchome.com.tw'] }

// A username is letters, digits and underscores, so a root file as oops.htm is no paper.
const checks = { username: wordRegex, category: digitsRegex }

const feeds = feedRows([
  { key: 'category', main: 'https://mypaper.pchome.com.tw/{username}/rss?cid={category}' },
  { key: 'posts', main: 'https://mypaper.pchome.com.tw/{username}/rss' },
])

const pages = pageRows([
  { key: 'category', main: '{scheme}://{host}/{username}/category/{category}{/tail*}' },
  { key: 'paper', main: '{scheme}://{host}/{username}{/tail*}' },
])

export const pchomeFeeds = defineFeedUrls('pchome', feeds, { checks })

export const pchomePages = definePageUrls(pages, { hosts, checks })

export const pchome = definePlatform({
  hosts,
  feeds: pchomeFeeds,
  pages: pchomePages,
})
