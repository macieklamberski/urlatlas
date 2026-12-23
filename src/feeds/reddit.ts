import { hosts } from '../pages/reddit.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// Rows with a fixed segment sit above the `{sort}` rows that would read it as a sort. Within a key,
// a row with more placeholders sits above one with fewer, since the first row the values fill is
// built.
const feeds = feedRows([
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'subreddit-search',
    main: '{scheme}://www.reddit.com/r/{subreddit}/search.rss?q={query}&restrict_sr=on',
    aliases: [
      // Each `{host}` row is the feed above it on any Reddit host, old. and new. among them, which
      // the page parser reads as pages. `resolve` passes no `host`, so it builds on www.
      '{scheme}://{host}/r/{subreddit}/search.rss?q={query}&restrict_sr=on',
    ],
  },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: '{scheme}://www.reddit.com/search.rss?q={query}',
    aliases: ['{scheme}://{host}/search.rss?q={query}'],
  },
  {
    key: 'wiki',
    main: '{scheme}://www.reddit.com/r/{subreddit}/wiki/index.rss',
    aliases: ['{scheme}://{host}/r/{subreddit}/wiki/index.rss'],
  },
  {
    key: 'post-comments',
    main: '{scheme}://www.reddit.com/r/{subreddit}/comments/{postId}/.rss',
    aliases: ['{scheme}://{host}/r/{subreddit}/comments/{postId}/.rss'],
  },
  {
    key: 'post-comments',
    main: '{scheme}://www.reddit.com/user/{username}/comments/{postId}/.rss',
    aliases: ['{scheme}://{host}/user/{username}/comments/{postId}/.rss'],
  },
  {
    key: 'comments',
    main: '{scheme}://www.reddit.com/r/{subreddit}/comments/.rss',
    aliases: ['{scheme}://{host}/r/{subreddit}/comments/.rss'],
  },
  {
    key: 'multireddit',
    main: '{scheme}://www.reddit.com/user/{username}/m/{multireddit}/.rss',
    aliases: ['{scheme}://{host}/user/{username}/m/{multireddit}/.rss'],
  },
  {
    key: 'user-submitted',
    main: '{scheme}://www.reddit.com/user/{username}/submitted/.rss',
    aliases: ['{scheme}://{host}/user/{username}/submitted/.rss'],
  },
  {
    key: 'user-comments',
    main: '{scheme}://www.reddit.com/user/{username}/comments/.rss',
    aliases: ['{scheme}://{host}/user/{username}/comments/.rss'],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'subreddits',
    main: '{scheme}://www.reddit.com/subreddits/{sort}/.rss',
    aliases: ['{scheme}://{host}/subreddits/{sort}/.rss'],
  },
  {
    key: 'subreddits',
    main: '{scheme}://www.reddit.com/subreddits/.rss',
    aliases: ['{scheme}://{host}/subreddits/.rss'],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'subreddit',
    main: '{scheme}://www.reddit.com/r/{subreddit}/{sort}/.rss?t={timeframe}',
    aliases: ['{scheme}://{host}/r/{subreddit}/{sort}/.rss?t={timeframe}'],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'subreddit',
    main: '{scheme}://www.reddit.com/r/{subreddit}/{sort}/.rss',
    aliases: ['{scheme}://{host}/r/{subreddit}/{sort}/.rss'],
  },
  {
    key: 'subreddit',
    main: '{scheme}://www.reddit.com/r/{subreddit}/.rss',
    aliases: [
      '{scheme}://www.reddit.com/r/{subreddit}.rss',
      '{scheme}://{host}/r/{subreddit}/.rss',
      '{scheme}://{host}/r/{subreddit}.rss',
    ],
  },
  {
    key: 'user',
    main: '{scheme}://www.reddit.com/user/{username}/.rss',
    aliases: ['{scheme}://{host}/user/{username}/.rss'],
  },
  {
    key: 'domain',
    main: '{scheme}://www.reddit.com/domain/{domain}/.rss',
    aliases: ['{scheme}://{host}/domain/{domain}/.rss'],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'posts',
    main: '{scheme}://www.reddit.com/{sort}/.rss?t={timeframe}',
    aliases: ['{scheme}://{host}/{sort}/.rss?t={timeframe}'],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'posts',
    main: '{scheme}://www.reddit.com/{sort}/.rss',
    aliases: ['{scheme}://{host}/{sort}/.rss'],
  },
  { key: 'posts', main: '{scheme}://www.reddit.com/.rss', aliases: ['{scheme}://{host}/.rss'] },
])

// The search, the order, the paging and the thread options of a listing. A reader's own feed adds
// the private `feed` and `user`.
const queryParamsRegex =
  /^(?:q|restrict_sr|include_over_18|type|syntax|sort|t|limit|count|after|before|show|context|depth|comment|geo_filter|f)$/

/** @deprecated Reddit retired its feeds, every subreddit feed answers 404. */
export const reddit = defineFeedUrls('reddit', feeds, { hosts, queryParams: queryParamsRegex })
