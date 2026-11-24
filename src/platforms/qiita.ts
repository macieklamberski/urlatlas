import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['qiita.com', 'www.qiita.com'] }

// The route words of the site, which name no user: qiita.com/tags/feed is the page of the tag feed.
const routeWords = ['tags', 'organizations', 'popular-items', 'official-columns']

const isUsername = (value: string): boolean => {
  return !isAnyOf(value, routeWords)
}

const feedChecks = { username: isUsername }
const pageChecks = feedChecks

// Qiita serves the user, tag and popular feeds at `/feed.atom` too. The literal rows read before
// `/{username}/feed`, so a user named popular-items or official-columns reads as the site feed.
const feeds = feedRows([
  { key: 'zine', main: 'https://qiita.com/official-columns/feed/', format: 'rss' },
  { key: 'zine', main: 'https://qiita.com/official-columns/feed/atom/', format: 'atom' },
  {
    key: 'popular',
    main: 'https://qiita.com/popular-items/feed',
    aliases: ['https://qiita.com/popular-items/feed.atom'],
  },
  {
    key: 'organization',
    main: 'https://qiita.com/organizations/{organization}/activities.atom',
  },
  {
    key: 'tag',
    main: 'https://qiita.com/tags/{tag}/feed',
    aliases: ['https://qiita.com/tags/{tag}/feed.atom'],
  },
  {
    key: 'posts',
    main: 'https://qiita.com/{username}/feed',
    aliases: ['https://qiita.com/{username}/feed.atom'],
  },
])

const pages = pageRows([
  { key: 'tag', main: 'https://qiita.com/tags/{tag}{/tail*}' },
  { key: 'organization', main: 'https://qiita.com/organizations/{organization}{/tail*}' },
  { key: 'popularItems', main: 'https://qiita.com/popular-items{/tail*}' },
  // Qiita Zine.
  { key: 'officialColumns', main: 'https://qiita.com/official-columns{/tail*}' },
  { key: 'user', main: 'https://qiita.com/{username}{/tail*}' },
])

export const qiita = {
  hosts,
  feeds: defineFeedUrls('qiita', feeds, { checks: feedChecks }),
  pages: definePageUrls(pages, { checks: pageChecks }),
} satisfies Platform
