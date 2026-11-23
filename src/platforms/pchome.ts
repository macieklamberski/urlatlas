import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex, wordRegex } from '../utils/urls.js'

const hosts = { exact: ['mypaper.pchome.com.tw', 'mypaper.m.pchome.com.tw'] }

// A category id is digits.
// A username is letters, digits and underscores, so a root file as oops.htm is no paper.
const checks = { username: wordRegex, category: digitsRegex }

const feeds = feedRows([
  { key: 'category', main: 'https://mypaper.pchome.com.tw/{username}/rss?cid={category}' },
  { key: 'posts', main: 'https://mypaper.pchome.com.tw/{username}/rss' },
])

const pages = pageRows([
  { key: 'category', main: '{scheme}://{host}/{username}/category/{category}/{*}' },
  { key: 'paper', main: '{scheme}://{host}/{username}/{*}' },
])

export const pchome = {
  hosts,
  feeds: defineFeedUrls('pchome', feeds, { checks }),
  pages: defineUrls(pages, { hosts, checks, isFallThrough: true }),
} satisfies Platform
