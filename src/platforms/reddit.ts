import { isAnyOf } from 'trousse'
import { defineTable } from 'urlmason'
import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const mirrorHosts = ['old.reddit.com', 'new.reddit.com']
const hosts = { exact: ['reddit.com', 'www.reddit.com', ...mirrorHosts] }

const sorts = ['hot', 'new', 'rising', 'controversial', 'top', 'best']
const subredditsSorts = ['new', 'popular']
const timeframes = ['hour', 'day', 'week', 'month', 'year', 'all']
// Only the top and controversial sorts take a timeframe.
const timeframeSorts = ['top', 'controversial']

const isSort = (value: string): boolean => {
  return isAnyOf(value, sorts)
}

const isSubredditsSort = (value: string): boolean => {
  return isAnyOf(value, subredditsSorts)
}

const isTimeframe = (value: string, params: Record<string, string | undefined>): boolean => {
  return isAnyOf(params.sort, timeframeSorts) && isAnyOf(value, timeframes)
}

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

// A subreddit, a user and a multireddit name holds no dot, so `/r/{subreddit}.rss` reads the name.
const pages = pageRows([
  { key: 'home', main: '{scheme}://{host}' },
  {
    key: 'site-sort',
    main: '{scheme}://{host}/{sort}?t={timeframe}',
    checks: { sort: isSort, timeframe: isTimeframe },
  },
  { key: 'site-sort', main: '{scheme}://{host}/{sort}', checks: { sort: isSort } },
  { key: 'site-search', main: '{scheme}://{host}/search{/tail*}?q={query}' },
  {
    key: 'subreddits',
    main: '{scheme}://{host}/subreddits/{sort}{/tail*}',
    aliases: [
      '{scheme}://{host}/subreddits/{sort}.{extension}{/tail*}',
      '{scheme}://{host}/reddits/{sort}{/tail*}',
      '{scheme}://{host}/reddits/{sort}.{extension}{/tail*}',
    ],
    checks: { sort: isSubredditsSort },
  },
  {
    key: 'subreddits',
    main: '{scheme}://{host}/subreddits{/tail*}',
    aliases: [
      '{scheme}://{host}/subreddits.{extension}',
      '{scheme}://{host}/reddits{/tail*}',
      '{scheme}://{host}/reddits.{extension}',
    ],
  },
  { key: 'domain', main: '{scheme}://{host}/domain/{domain}{/tail*}' },
  {
    key: 'search',
    main: '{scheme}://{host}/r/{subreddit}/search{/tail*}?q={query}',
    aliases: ['{scheme}://{host}/r/{subreddit}/search.{extension}{/tail*}?q={query}'],
    checks: { subreddit: dotlessRegex },
  },
  {
    key: 'search',
    main: '{scheme}://{host}/r/{subreddit}/search{/tail*}',
    aliases: ['{scheme}://{host}/r/{subreddit}/search.{extension}{/tail*}'],
    checks: { subreddit: dotlessRegex },
  },
  {
    key: 'wiki',
    main: '{scheme}://{host}/r/{subreddit}/wiki{/tail*}',
    aliases: ['{scheme}://{host}/r/{subreddit}/wiki.{extension}{/tail*}'],
    checks: { subreddit: dotlessRegex },
  },
  {
    key: 'post',
    main: '{scheme}://{host}/r/{subreddit}/comments/{postId}{/tail*}',
    checks: { subreddit: dotlessRegex },
  },
  {
    key: 'subreddit',
    main: '{scheme}://{host}/r/{subreddit}/{sort}{/tail*}?t={timeframe}',
    checks: { subreddit: dotlessRegex, sort: isSort, timeframe: isTimeframe },
  },
  {
    key: 'subreddit',
    main: '{scheme}://{host}/r/{subreddit}/{sort}{/tail*}',
    checks: { subreddit: dotlessRegex, sort: isSort },
  },
  {
    key: 'subreddit',
    main: '{scheme}://{host}/r/{subreddit}{/tail*}',
    aliases: ['{scheme}://{host}/r/{subreddit}.{extension}{/tail*}'],
    checks: { subreddit: dotlessRegex },
  },
  {
    key: 'multireddit',
    main: '{scheme}://{host}/user/{username}/m/{multireddit}{/tail*}',
    aliases: [
      '{scheme}://{host}/user/{username}/m/{multireddit}.{extension}{/tail*}',
      '{scheme}://{host}/u/{username}/m/{multireddit}{/tail*}',
      '{scheme}://{host}/u/{username}/m/{multireddit}.{extension}{/tail*}',
    ],
    checks: { username: dotlessRegex, multireddit: dotlessRegex },
  },
  {
    key: 'submitted',
    main: '{scheme}://{host}/user/{username}/submitted{/tail*}',
    aliases: [
      '{scheme}://{host}/user/{username}/submitted.{extension}{/tail*}',
      '{scheme}://{host}/u/{username}/submitted{/tail*}',
      '{scheme}://{host}/u/{username}/submitted.{extension}{/tail*}',
    ],
    checks: { username: dotlessRegex },
  },
  {
    key: 'user-post',
    main: '{scheme}://{host}/user/{username}/comments/{postId}{/tail*}',
    aliases: ['{scheme}://{host}/u/{username}/comments/{postId}{/tail*}'],
    checks: { username: dotlessRegex },
  },
  {
    key: 'comments',
    main: '{scheme}://{host}/user/{username}/comments{/tail*}',
    aliases: ['{scheme}://{host}/u/{username}/comments{/tail*}'],
    checks: { username: dotlessRegex },
  },
  {
    key: 'user',
    main: '{scheme}://{host}/user/{username}{/tail*}',
    aliases: [
      '{scheme}://{host}/user/{username}.{extension}{/tail*}',
      '{scheme}://{host}/u/{username}{/tail*}',
      '{scheme}://{host}/u/{username}.{extension}{/tail*}',
    ],
    checks: { username: dotlessRegex },
  },
])

// A subreddit without a community icon has an `icon_img`, and a user without one a Snoovatar.
const favicons = faviconRows([
  {
    key: 'api',
    main: 'https://www.reddit.com/r/{subreddit}/about.json',
    isBuildOnly: true,
    pointers: ['/data/community_icon', '/data/icon_img'],
  },
  {
    key: 'api',
    main: 'https://www.reddit.com/user/{username}/about.json',
    isBuildOnly: true,
    pointers: ['/data/icon_img', '/data/snoovatar_img'],
  },
  { key: 'icon', main: 'https://styles.redditmedia.com{/path*}' },
])

// The player serves on embed.reddit.com, and every other host answers 301 to the post page on
// www.reddit.com or serves it, so a post page reads as the player of the post it names.
const playerHosts = {
  exact: [
    'reddit.com',
    'www.reddit.com',
    'old.reddit.com',
    'new.reddit.com',
    'embed.reddit.com',
    'www.redditmedia.com',
  ],
}

// The player takes the whole permalink, the subreddit or account in front of the post: the post id
// alone answers the not-found shell. A comment's permalink writes `/comment/{commentId}/` in place
// of the title slug, and the player serves both. The player answers only `/user/`, so `/u/` is
// read as its alias. A slug is dropped, and so is every query parameter.
const embeds = pageRows([
  {
    key: 'comment',
    main: 'https://embed.reddit.com/r/{subreddit}/comments/{postId}/comment/{commentId}/',
    aliases: [
      '{scheme}://{host}/r/{subreddit}/comments/{postId}/comment/{commentId}/',
      '{scheme}://{host}/r/{subreddit}/comments/{postId}/{slug}/{commentId}/',
    ],
  },
  {
    key: 'comment',
    main: 'https://embed.reddit.com/user/{username}/comments/{postId}/comment/{commentId}/',
    aliases: [
      '{scheme}://{host}/user/{username}/comments/{postId}/comment/{commentId}/',
      '{scheme}://{host}/user/{username}/comments/{postId}/{slug}/{commentId}/',
      '{scheme}://{host}/u/{username}/comments/{postId}/comment/{commentId}/',
      '{scheme}://{host}/u/{username}/comments/{postId}/{slug}/{commentId}/',
    ],
  },
  {
    key: 'post',
    main: 'https://embed.reddit.com/r/{subreddit}/comments/{postId}/',
    aliases: [
      '{scheme}://{host}/r/{subreddit}/comments/{postId}/',
      '{scheme}://{host}/r/{subreddit}/comments/{postId}/{slug}/',
    ],
  },
  {
    key: 'post',
    main: 'https://embed.reddit.com/user/{username}/comments/{postId}/',
    aliases: [
      '{scheme}://{host}/user/{username}/comments/{postId}/',
      '{scheme}://{host}/user/{username}/comments/{postId}/{slug}/',
      '{scheme}://{host}/u/{username}/comments/{postId}/',
      '{scheme}://{host}/u/{username}/comments/{postId}/{slug}/',
    ],
  },
  {
    key: 'subreddit',
    main: 'https://embed.reddit.com/r/{subreddit}/',
    aliases: ['{scheme}://{host}/r/{subreddit}/'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const reddit = definePlatform({
  hosts,
  feeds: defineFeedUrls('reddit', feeds, { hosts: { exact: mirrorHosts } }),
  pages: definePageUrls(pages, { hosts, lenient: { textCase: true, trailingSlash: true } }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
  favicons: defineFaviconUrls('reddit', favicons),
})
