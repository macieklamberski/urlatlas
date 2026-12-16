import { checks } from '../pages/habr.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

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

export const habr = defineFeedUrls('habr', feeds, { checks, lenient: { trailingSlash: true } })
