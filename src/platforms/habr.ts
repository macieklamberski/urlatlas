import { isLocale } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['habr.com', 'www.habr.com'] }

// An article id is digits.
const checks = { language: isLocale, post: digitsRegex }

// The first row of a key is the feed Habr's pages link or, for a user, the one that link redirects
// to. The hub and user spellings below it serve the same items, a top listing is the same feed
// sorted, and a tag without its language prefix is the same tag.
const feeds = feedRows([
  { key: 'articles', main: 'https://habr.com/{language}/rss/articles/' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'articles', main: 'https://habr.com/{language}/rss/articles/top/' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'articles', main: 'https://habr.com/{language}/rss/articles/top/{period}/' },
  { key: 'news', main: 'https://habr.com/{language}/rss/news/' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'news', main: 'https://habr.com/{language}/rss/news/top/{period}/' },
  { key: 'hub-posts', main: 'https://habr.com/{language}/rss/hubs/{hub}/posts/' },
  { key: 'flow', main: 'https://habr.com/{language}/rss/flows/{flow}/articles/' },
  { key: 'tag', main: 'https://habr.com/{language}/rss/tag/{tag}/' },
  { key: 'tag', main: 'https://habr.com/rss/tag/{tag}/' },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: 'https://habr.com/{language}/rss/search/?q={query}&target_type=posts',
  },
  {
    key: 'comments',
    main: 'https://habr.com/{language}/rss/publications/{post}/',
    aliases: [
      // An article page links this spelling, which redirects to the publications one with a 301.
      'https://habr.com/{language}/rss/post/{post}/',
    ],
  },
  // A subscription feed carries the reader's private token, so the table only claims it.
  { key: 'subscriptions', main: 'https://habr.com/{language}/rss/feed/{token}/' },
  {
    key: 'hub',
    main: 'https://habr.com/{language}/rss/hubs/{hub}/articles/',
    aliases: [
      'https://habr.com/{language}/rss/hubs/{hub}/articles/all/',
      'https://habr.com/{language}/rss/hub/{hub}/',
    ],
  },
  {
    key: 'user',
    main: 'https://habr.com/{language}/rss/users/{username}/publications/articles/',
    aliases: [
      'https://habr.com/{language}/rss/users/{username}/articles/',
      'https://habr.com/{language}/rss/users/{username}/posts/',
      'https://habr.com/{language}/rss/users/{username}/publications/posts/',
    ],
  },
  {
    key: 'company',
    main: 'https://habr.com/{language}/rss/companies/{company}/articles/',
    aliases: [
      'https://habr.com/{language}/rss/companies/{company}/articles/all/',
      'https://habr.com/{language}/rss/company/{company}/blog/',
    ],
  },
])

const pages = pageRows([])

export const habr = {
  hosts,
  feeds: defineFeedUrls('habr', feeds, { checks }),
  pages: definePageUrls(pages, { checks }),
} satisfies Platform
