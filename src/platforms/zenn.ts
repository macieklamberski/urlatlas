import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'

const hosts = { exact: ['zenn.dev', 'www.zenn.dev'] }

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
const pages = urlRows([
  { key: 'topic', main: 'https://zenn.dev/topics/{topic}{/tail*}' },
  { key: 'publication', main: 'https://zenn.dev/p/{publication}{/tail*}' },
  // Zenn's own scraps section, as `/scraps/new`, names no user. A scrap sits under its author, as
  // `/{username}/scraps/{id}`.
  { key: 'scraps', main: 'https://zenn.dev/scraps/{route}{/tail*}' },
  { key: 'home', main: 'https://zenn.dev' },
  { key: 'user', main: 'https://zenn.dev/{username}' },
  { key: 'post', main: 'https://zenn.dev/{username}{/tail*}' },
])

export const zenn = definePlatform({
  hosts,
  feeds: defineFeedUrls('zenn', feeds),
  pages: definePageUrls(pages, { lenient: { textCase: true, trailingSlash: true } }),
})
