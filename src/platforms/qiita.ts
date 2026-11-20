import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['qiita.com', 'www.qiita.com'] }

// The route words of the site, which name no user: qiita.com/tags/feed is the page of the tag feed.
const routeWords = ['tags', 'organizations', 'popular-items', 'official-columns']

const isUsername = (value: string): boolean => {
  return !isAnyOf(value, routeWords)
}

// Qiita serves the user, tag and popular feeds at `/feed.atom` too. The literal rows read before
// `/{username}/feed`, so a user named popular-items or official-columns reads as the site feed.
const feeds = defineFeedUrls(
  'qiita',
  [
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
  ],
  {
    checks: { username: isUsername },
  },
)

export const qiita = {
  hosts,
  feeds,
} satisfies Platform
