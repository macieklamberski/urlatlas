import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const mirrorHosts = ['old.reddit.com', 'new.reddit.com']
const hosts = { exact: ['reddit.com', 'www.reddit.com', ...mirrorHosts] }

// Rows with a fixed segment sit above the `{sort}` rows that would read it as a sort. Within a key,
// a row with more placeholders sits above one with fewer, since the first row the values fill is
// built.
const feeds = feedRows([
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'subreddit-search',
    main: 'https://www.reddit.com/r/{subreddit}/search.rss?q={query}&restrict_sr=on',
    aliases: [
      // Each `{host}` row is the feed above it on old. and new., which the page parser reads as
      // pages. `resolve` passes no `host`, so it builds on www.
      '{scheme}://{host}/r/{subreddit}/search.rss?q={query}&restrict_sr=on',
    ],
  },
  // Removal candidate: a feed of the reader's own search.
  { key: 'search', main: 'https://www.reddit.com/search.rss?q={query}' },
  {
    key: 'wiki',
    main: 'https://www.reddit.com/r/{subreddit}/wiki/index.rss',
    aliases: ['{scheme}://{host}/r/{subreddit}/wiki/index.rss'],
  },
  {
    key: 'post-comments',
    main: 'https://www.reddit.com/r/{subreddit}/comments/{postId}/.rss',
    aliases: ['{scheme}://{host}/r/{subreddit}/comments/{postId}/.rss'],
  },
  {
    key: 'post-comments',
    main: 'https://www.reddit.com/user/{username}/comments/{postId}/.rss',
    aliases: ['{scheme}://{host}/user/{username}/comments/{postId}/.rss'],
  },
  {
    key: 'comments',
    main: 'https://www.reddit.com/r/{subreddit}/comments/.rss',
    aliases: ['{scheme}://{host}/r/{subreddit}/comments/.rss'],
  },
  {
    key: 'multireddit',
    main: 'https://www.reddit.com/user/{username}/m/{multireddit}/.rss',
    aliases: ['{scheme}://{host}/user/{username}/m/{multireddit}/.rss'],
  },
  {
    key: 'user-submitted',
    main: 'https://www.reddit.com/user/{username}/submitted/.rss',
    aliases: ['{scheme}://{host}/user/{username}/submitted/.rss'],
  },
  {
    key: 'user-comments',
    main: 'https://www.reddit.com/user/{username}/comments/.rss',
    aliases: ['{scheme}://{host}/user/{username}/comments/.rss'],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'subreddits',
    main: 'https://www.reddit.com/subreddits/{sort}/.rss',
    aliases: ['{scheme}://{host}/subreddits/{sort}/.rss'],
  },
  {
    key: 'subreddits',
    main: 'https://www.reddit.com/subreddits/.rss',
    aliases: ['{scheme}://{host}/subreddits/.rss'],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'subreddit',
    main: 'https://www.reddit.com/r/{subreddit}/{sort}/.rss?t={timeframe}',
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'subreddit',
    main: 'https://www.reddit.com/r/{subreddit}/{sort}/.rss',
    aliases: ['{scheme}://{host}/r/{subreddit}/{sort}/.rss'],
  },
  {
    key: 'subreddit',
    main: 'https://www.reddit.com/r/{subreddit}/.rss',
    aliases: [
      'https://www.reddit.com/r/{subreddit}.rss',
      '{scheme}://{host}/r/{subreddit}/.rss',
      '{scheme}://{host}/r/{subreddit}.rss',
    ],
  },
  {
    key: 'user',
    main: 'https://www.reddit.com/user/{username}/.rss',
    aliases: ['{scheme}://{host}/user/{username}/.rss'],
  },
  {
    key: 'domain',
    main: 'https://www.reddit.com/domain/{domain}/.rss',
    aliases: ['{scheme}://{host}/domain/{domain}/.rss'],
  },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'posts', main: 'https://www.reddit.com/{sort}/.rss?t={timeframe}' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'posts', main: 'https://www.reddit.com/{sort}/.rss' },
  { key: 'posts', main: 'https://www.reddit.com/.rss' },
])

const pages = pageRows([])

export const reddit = {
  hosts,
  feeds: defineFeedUrls('reddit', feeds, { hosts: { exact: mirrorHosts } }),
  pages: definePageUrls(pages, { hosts: { exact: mirrorHosts } }),
} satisfies Platform
