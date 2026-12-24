import { isAnyOf } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

export const hosts = {
  exact: ['reddit.com', 'www.reddit.com', 'old.reddit.com', 'new.reddit.com', 'np.reddit.com'],
}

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

// A subreddit, a user and a multireddit name holds no dot, so `/r/{subreddit}.rss` reads the name.
// A post id holds none either, so `/comments/.rss` names no post.
const pages = urlRows([
  {
    key: 'home',
    main: '{scheme}://{host}',
    aliases: ['{scheme}://{host}/.rss'],
  },
  {
    key: 'site-sort',
    main: '{scheme}://{host}/{sort}?t={timeframe}',
    aliases: ['{scheme}://{host}/{sort}/.rss?t={timeframe}'],
    checks: { sort: isSort, timeframe: isTimeframe },
  },
  {
    key: 'site-sort',
    main: '{scheme}://{host}/{sort}',
    aliases: ['{scheme}://{host}/{sort}/.rss'],
    checks: { sort: isSort },
  },
  {
    key: 'site-search',
    main: '{scheme}://{host}/search{/tail*}?q={query}',
    aliases: ['{scheme}://{host}/search.rss?q={query}'],
  },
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
  // A search stays in the subreddit only with `restrict_sr`.
  {
    key: 'search',
    main: '{scheme}://{host}/r/{subreddit}/search{/tail*}?q={query}&restrict_sr={restrict}',
    aliases: [
      '{scheme}://{host}/r/{subreddit}/search.{extension}{/tail*}?q={query}&restrict_sr={restrict}',
    ],
    checks: { subreddit: dotlessRegex, restrict: /^(?:on|1|true)$/i },
  },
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
    aliases: ['{scheme}://{host}/r/{subreddit}/comments/{postId}.{extension}{/tail*}'],
    checks: { subreddit: dotlessRegex, postId: dotlessRegex },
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
    aliases: [
      '{scheme}://{host}/user/{username}/comments/{postId}.{extension}{/tail*}',
      '{scheme}://{host}/u/{username}/comments/{postId}{/tail*}',
      '{scheme}://{host}/u/{username}/comments/{postId}.{extension}{/tail*}',
    ],
    checks: { username: dotlessRegex, postId: dotlessRegex },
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

/** @deprecated Reddit retired its feeds, every subreddit feed answers 404. */
export const reddit = definePageUrls(pages, {
  hosts,
  lenient: { textCase: true, trailingSlash: true },
})
