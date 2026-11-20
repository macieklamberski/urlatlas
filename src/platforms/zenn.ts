import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['zenn.dev', 'www.zenn.dev'] }

// The routes of topics and publications, so /topics/feed is the page of a topic named feed.
const reservedUsernames = ['topics', 'p']

const isUsername = (value: string): boolean => {
  return !isAnyOf(value, reservedUsernames)
}

// A user's feed lists only the posts on their own page. With `all=1` it adds their posts in
// publications.
const feeds = defineFeedUrls(
  'zenn',
  [
    { key: 'topic', main: 'https://zenn.dev/topics/{topic}/feed' },
    { key: 'publication', main: 'https://zenn.dev/p/{publication}/feed' },
    { key: 'posts', main: 'https://zenn.dev/{username}/feed' },
    { key: 'all-posts', main: 'https://zenn.dev/{username}/feed?all=1' },
    { key: 'trending', main: 'https://zenn.dev/feed' },
  ],
  {
    checks: { username: isUsername },
  },
)

export const zenn = {
  hosts,
  feeds,
} satisfies Platform
