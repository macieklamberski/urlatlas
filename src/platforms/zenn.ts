import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['zenn.dev', 'www.zenn.dev'] }

// The routes of topics and publications, so /topics/feed is the page of a topic named feed.
const reservedUsernames = ['topics', 'p']

const isUsername = (value: string): boolean => {
  return !isAnyOf(value, reservedUsernames)
}

const feedChecks = { username: isUsername }
const pageChecks = feedChecks

// A user's feed lists only the posts on their own page. With `all=1` it adds their posts in
// publications.
const feeds = feedRows([
  { key: 'topic', main: 'https://zenn.dev/topics/{topic}/feed' },
  { key: 'publication', main: 'https://zenn.dev/p/{publication}/feed' },
  { key: 'posts', main: 'https://zenn.dev/{username}/feed' },
  { key: 'all-posts', main: 'https://zenn.dev/{username}/feed?all=1' },
  { key: 'trending', main: 'https://zenn.dev/feed' },
])

// A second segment under a user is one of their articles, books or scraps.
const pages = pageRows([
  { key: 'topic', main: 'https://zenn.dev/topics/{topic}{/tail*}' },
  { key: 'publication', main: 'https://zenn.dev/p/{publication}{/tail*}' },
  { key: 'home', main: 'https://zenn.dev' },
  { key: 'user', main: 'https://zenn.dev/{username}' },
  { key: 'post', main: 'https://zenn.dev/{username}{/tail*}' },
])

export const zenn = {
  hosts,
  feeds: defineFeedUrls('zenn', feeds, { checks: feedChecks }),
  pages: definePageUrls(pages, { checks: pageChecks }),
} satisfies Platform
