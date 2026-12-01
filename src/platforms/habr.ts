import { isLocale } from 'trousse'
import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['habr.com', 'www.habr.com'] }

const checks = { language: isLocale, post: digitsRegex }

// The first row of a key is the feed Habr's pages link or, for a user, the one that link redirects
// to. The hub and user spellings below it serve the same items, and a top listing is the same feed
// sorted. A feed under a language prefix, as `/ru/rss/articles/` or `/en/rss/articles/`, serves the
// same entries as the one without it.
const feeds = feedRows([
  {
    key: 'articles',
    main: 'https://habr.com/rss/articles/',
    aliases: ['https://habr.com/{language}/rss/articles/'],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'articles',
    main: 'https://habr.com/rss/articles/top/',
    aliases: ['https://habr.com/{language}/rss/articles/top/'],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'articles',
    main: 'https://habr.com/rss/articles/top/{period}/',
    aliases: ['https://habr.com/{language}/rss/articles/top/{period}/'],
  },
  {
    key: 'news',
    main: 'https://habr.com/rss/news/',
    aliases: ['https://habr.com/{language}/rss/news/'],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'news',
    main: 'https://habr.com/rss/news/top/{period}/',
    aliases: ['https://habr.com/{language}/rss/news/top/{period}/'],
  },
  {
    key: 'hub-posts',
    main: 'https://habr.com/rss/hubs/{hub}/posts/',
    aliases: ['https://habr.com/{language}/rss/hubs/{hub}/posts/'],
  },
  {
    key: 'flow',
    main: 'https://habr.com/rss/flows/{flow}/articles/',
    aliases: ['https://habr.com/{language}/rss/flows/{flow}/articles/'],
  },
  {
    key: 'tag',
    main: 'https://habr.com/rss/tag/{tag}/',
    aliases: ['https://habr.com/{language}/rss/tag/{tag}/'],
  },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: 'https://habr.com/rss/search/?q={query}&target_type=posts',
    aliases: ['https://habr.com/{language}/rss/search/?q={query}&target_type=posts'],
  },
  {
    key: 'comments',
    main: 'https://habr.com/rss/publications/{post}/',
    aliases: [
      'https://habr.com/{language}/rss/publications/{post}/',
      // An article page links this spelling, which redirects to the publications one with a 301.
      'https://habr.com/rss/post/{post}/',
      'https://habr.com/{language}/rss/post/{post}/',
    ],
  },
  // A subscription feed carries the reader's private token, so the table only claims it.
  { key: 'subscriptions', main: 'https://habr.com/{language}/rss/feed/{token}/' },
  {
    key: 'hub',
    main: 'https://habr.com/rss/hubs/{hub}/articles/',
    aliases: [
      'https://habr.com/{language}/rss/hubs/{hub}/articles/',
      'https://habr.com/rss/hubs/{hub}/articles/all/',
      'https://habr.com/{language}/rss/hubs/{hub}/articles/all/',
      'https://habr.com/rss/hub/{hub}/',
      'https://habr.com/{language}/rss/hub/{hub}/',
    ],
  },
  {
    key: 'user',
    main: 'https://habr.com/rss/users/{username}/publications/articles/',
    aliases: [
      'https://habr.com/{language}/rss/users/{username}/publications/articles/',
      'https://habr.com/rss/users/{username}/articles/',
      'https://habr.com/{language}/rss/users/{username}/articles/',
      'https://habr.com/rss/users/{username}/posts/',
      'https://habr.com/{language}/rss/users/{username}/posts/',
      'https://habr.com/rss/users/{username}/publications/posts/',
      'https://habr.com/{language}/rss/users/{username}/publications/posts/',
    ],
  },
  {
    key: 'company',
    main: 'https://habr.com/rss/companies/{company}/articles/',
    aliases: [
      'https://habr.com/{language}/rss/companies/{company}/articles/',
      'https://habr.com/rss/companies/{company}/articles/all/',
      'https://habr.com/{language}/rss/companies/{company}/articles/all/',
      'https://habr.com/rss/company/{company}/blog/',
      'https://habr.com/{language}/rss/company/{company}/blog/',
    ],
  },
])

// A page without a language prefix is the Russian site, and its rows are aliases with no
// language. A company article sits under the company, so it is read before the company page.
const pages = pageRows([
  {
    key: 'hub',
    main: 'https://habr.com/{language}/hubs/{hub}{/tail*}',
    aliases: [
      'https://habr.com/{language}/hub/{hub}{/tail*}',
      'https://habr.com/hubs/{hub}{/tail*}',
      'https://habr.com/hub/{hub}{/tail*}',
    ],
  },
  {
    key: 'user',
    main: 'https://habr.com/{language}/users/{username}{/tail*}',
    aliases: ['https://habr.com/users/{username}{/tail*}'],
  },
  {
    key: 'article',
    main: 'https://habr.com/{language}/companies/{company}/articles/{post}{/tail*}',
    aliases: [
      'https://habr.com/{language}/companies/{company}/blog/{post}{/tail*}',
      'https://habr.com/{language}/companies/{company}/news/{post}{/tail*}',
      'https://habr.com/{language}/companies/{company}/post/{post}{/tail*}',
      'https://habr.com/{language}/companies/{company}/posts/{post}{/tail*}',
      'https://habr.com/{language}/company/{company}/articles/{post}{/tail*}',
      'https://habr.com/{language}/company/{company}/blog/{post}{/tail*}',
      'https://habr.com/{language}/company/{company}/news/{post}{/tail*}',
      'https://habr.com/{language}/company/{company}/post/{post}{/tail*}',
      'https://habr.com/{language}/company/{company}/posts/{post}{/tail*}',
      'https://habr.com/companies/{company}/articles/{post}{/tail*}',
      'https://habr.com/companies/{company}/blog/{post}{/tail*}',
      'https://habr.com/companies/{company}/news/{post}{/tail*}',
      'https://habr.com/companies/{company}/post/{post}{/tail*}',
      'https://habr.com/companies/{company}/posts/{post}{/tail*}',
      'https://habr.com/company/{company}/articles/{post}{/tail*}',
      'https://habr.com/company/{company}/blog/{post}{/tail*}',
      'https://habr.com/company/{company}/news/{post}{/tail*}',
      'https://habr.com/company/{company}/post/{post}{/tail*}',
      'https://habr.com/company/{company}/posts/{post}{/tail*}',
    ],
  },
  {
    key: 'article',
    main: 'https://habr.com/{language}/articles/{post}{/tail*}',
    aliases: [
      'https://habr.com/{language}/blog/{post}{/tail*}',
      'https://habr.com/{language}/news/{post}{/tail*}',
      'https://habr.com/{language}/post/{post}{/tail*}',
      'https://habr.com/{language}/posts/{post}{/tail*}',
      'https://habr.com/articles/{post}{/tail*}',
      'https://habr.com/blog/{post}{/tail*}',
      'https://habr.com/news/{post}{/tail*}',
      'https://habr.com/post/{post}{/tail*}',
      'https://habr.com/posts/{post}{/tail*}',
    ],
  },
  {
    key: 'company',
    main: 'https://habr.com/{language}/companies/{company}{/tail*}',
    aliases: [
      'https://habr.com/{language}/company/{company}{/tail*}',
      'https://habr.com/companies/{company}{/tail*}',
      'https://habr.com/company/{company}{/tail*}',
    ],
  },
  {
    key: 'flow',
    main: 'https://habr.com/{language}/flows/{flow}{/tail*}',
    aliases: ['https://habr.com/flows/{flow}{/tail*}'],
  },
  {
    key: 'home',
    main: 'https://habr.com/{language}{/tail*}',
    aliases: ['https://habr.com{/tail*}'],
  },
])

// A user without an avatar gets one of the numbered generic pictures.
const favicons = faviconRows([
  { key: 'placeholder', main: 'https://assets.habr.com{/release*}/img/avatars/{number}.png' },
])

export const habrFeeds = defineFeedUrls('habr', feeds, { checks, lenient: { trailingSlash: true } })

export const habrPages = definePageUrls(pages, { checks })

export const habrFavicons = defineFaviconUrls('habr', favicons)

export const habr = definePlatform({
  hosts,
  feeds: habrFeeds,
  pages: habrPages,
  favicons: habrFavicons,
})
