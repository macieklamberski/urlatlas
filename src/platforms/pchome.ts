import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex, wordRegex } from '../utils/urls.js'

const hosts = { exact: ['mypaper.pchome.com.tw', 'mypaper.m.pchome.com.tw'] }

const feeds = defineFeedUrls(
  'pchome',
  [
    { key: 'category', main: 'https://mypaper.pchome.com.tw/{username}/rss?cid={category}' },
    { key: 'posts', main: 'https://mypaper.pchome.com.tw/{username}/rss' },
  ],
  // A category id is digits.
  // A username is letters, digits and underscores, so a root file as oops.htm is no paper.
  { checks: { username: wordRegex, category: digitsRegex } },
)

export const pchome = {
  hosts,
  feeds,
} satisfies Platform
