import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex, wordRegex } from '../utils/urls.js'

const hosts = { exact: ['mypaper.pchome.com.tw', 'mypaper.m.pchome.com.tw'] }

// A username is letters, digits and underscores, so a root file as oops.htm is no paper.
const feedChecks = { username: wordRegex, category: digitsRegex }
const pageChecks = feedChecks

const feeds = feedRows([
  { key: 'category', main: 'https://mypaper.pchome.com.tw/{username}/rss?cid={category}' },
  { key: 'posts', main: 'https://mypaper.pchome.com.tw/{username}/rss' },
])

const pages = pageRows([
  { key: 'category', main: '{scheme}://{host}/{username}/category/{category}{/tail*}' },
  { key: 'paper', main: '{scheme}://{host}/{username}{/tail*}' },
])

export const pchome = {
  hosts,
  feeds: defineFeedUrls('pchome', feeds, { checks: feedChecks }),
  pages: definePageUrls(pages, { hosts, checks: pageChecks }),
} satisfies Platform
