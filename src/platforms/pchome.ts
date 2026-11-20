import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['mypaper.pchome.com.tw', 'mypaper.m.pchome.com.tw'] }

// A username is letters, digits and underscores, so a root file as oops.htm is no paper.
const usernameRegex = /^\w+$/

const feeds = defineFeedUrls(
  'pchome',
  [
    { key: 'category', main: 'https://mypaper.pchome.com.tw/{username}/rss?cid={category}' },
    { key: 'posts', main: 'https://mypaper.pchome.com.tw/{username}/rss' },
  ],
  // A category id is digits.
  {
    checks: { username: usernameRegex, category: digitsRegex },
  },
)

export const pchome = {
  hosts,
  feeds,
} satisfies Platform
