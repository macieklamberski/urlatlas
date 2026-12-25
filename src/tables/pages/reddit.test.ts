import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { reddit } from './reddit.js'

const pageCases: Array<PageCase> = [
  [
    'https://np.reddit.com/r/programming/',
    'subreddit',
    { host: 'np.reddit.com', subreddit: 'programming', scheme: 'https' },
  ],
  ['https://reddit.com/', 'home', { host: 'reddit.com', scheme: 'https' }],
  [
    'https://www.reddit.com/new',
    'site-sort',
    { host: 'www.reddit.com', sort: 'new', scheme: 'https' },
  ],
  [
    'https://www.reddit.com/Top?t=week',
    'site-sort',
    { host: 'www.reddit.com', sort: 'Top', timeframe: 'week', scheme: 'https' },
  ],
  [
    'https://www.reddit.com/new?t=week',
    'site-sort',
    { host: 'www.reddit.com', sort: 'new', scheme: 'https' },
  ],
  [
    'https://reddit.com/search?q=typescript',
    'site-search',
    { host: 'reddit.com', query: 'typescript', scheme: 'https' },
  ],
  ['https://www.reddit.com/subreddits', 'subreddits', { host: 'www.reddit.com', scheme: 'https' }],
  [
    'https://www.reddit.com/subreddits/popular',
    'subreddits',
    { host: 'www.reddit.com', sort: 'popular', scheme: 'https' },
  ],
  [
    'https://www.reddit.com/subreddits.rss',
    'subreddits',
    { host: 'www.reddit.com', extension: 'rss', scheme: 'https' },
  ],
  [
    'https://www.reddit.com/reddits/new.rss',
    'subreddits',
    { host: 'www.reddit.com', sort: 'new', extension: 'rss', scheme: 'https' },
  ],
  [
    'https://reddit.com/domain/example.com',
    'domain',
    { host: 'reddit.com', domain: 'example.com', scheme: 'https' },
  ],
  [
    'https://reddit.com/r/programming/search?q=rust',
    'search',
    { host: 'reddit.com', subreddit: 'programming', query: 'rust', scheme: 'https' },
  ],
  [
    'https://www.reddit.com/r/programming/search.rss?q=rust&restrict_sr=on',
    'search',
    {
      host: 'www.reddit.com',
      subreddit: 'programming',
      query: 'rust',
      restrict: 'on',
      extension: 'rss',
      scheme: 'https',
    },
  ],
  [
    'https://www.reddit.com/r/programming/wiki.rss',
    'wiki',
    { host: 'www.reddit.com', subreddit: 'programming', extension: 'rss', scheme: 'https' },
  ],
  [
    'https://reddit.com/r/programming/search',
    'search',
    { host: 'reddit.com', subreddit: 'programming', scheme: 'https' },
  ],
  [
    'https://reddit.com/r/AskReddit/comments/abc123/whats_your_favorite',
    'post',
    { host: 'reddit.com', subreddit: 'AskReddit', postId: 'abc123', scheme: 'https' },
  ],
  [
    'https://reddit.com/r/AskReddit/comments',
    'subreddit',
    { host: 'reddit.com', subreddit: 'AskReddit', scheme: 'https' },
  ],
  [
    'https://www.reddit.com/r/rust/top?t=month',
    'subreddit',
    { host: 'www.reddit.com', subreddit: 'rust', sort: 'top', timeframe: 'month', scheme: 'https' },
  ],
  [
    'https://www.reddit.com/r/rust/hot?t=month',
    'subreddit',
    { host: 'www.reddit.com', subreddit: 'rust', sort: 'hot', scheme: 'https' },
  ],
  [
    'https://reddit.com/r/programming/Hot',
    'subreddit',
    { host: 'reddit.com', subreddit: 'programming', sort: 'Hot', scheme: 'https' },
  ],
  [
    'https://reddit.com/r/programming/about',
    'subreddit',
    { host: 'reddit.com', subreddit: 'programming', scheme: 'https' },
  ],
  [
    'https://old.reddit.com/r/programming',
    'subreddit',
    { host: 'old.reddit.com', subreddit: 'programming', scheme: 'https' },
  ],
  [
    'https://www.reddit.com/r/programming.rss',
    'subreddit',
    { host: 'www.reddit.com', subreddit: 'programming', extension: 'rss', scheme: 'https' },
  ],
  [
    'https://www.reddit.com/u/bob/m/sfwpornnetwork.rss',
    'multireddit',
    {
      host: 'www.reddit.com',
      username: 'bob',
      multireddit: 'sfwpornnetwork',
      extension: 'rss',
      scheme: 'https',
    },
  ],
  [
    'https://www.reddit.com/user/alice/submitted.rss',
    'submitted',
    { host: 'www.reddit.com', username: 'alice', extension: 'rss', scheme: 'https' },
  ],
  [
    'https://reddit.com/user/alice/comments/abc123/whats_your_favorite',
    'user-post',
    { host: 'reddit.com', username: 'alice', postId: 'abc123', scheme: 'https' },
  ],
  [
    'https://reddit.com/user/alice/upvoted',
    'user',
    { host: 'reddit.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://www.reddit.com/u/alice.rss',
    'user',
    { host: 'www.reddit.com', username: 'alice', extension: 'rss', scheme: 'https' },
  ],
  [
    'https://reddit.com/r/programming/',
    'subreddit',
    { host: 'reddit.com', subreddit: 'programming', scheme: 'https' },
  ],
  [
    'https://reddit.com/r/programming?sort=new',
    'subreddit',
    { host: 'reddit.com', subreddit: 'programming', scheme: 'https' },
  ],
  [
    'https://www.reddit.com/r/programming.atom',
    'subreddit',
    { host: 'www.reddit.com', subreddit: 'programming', extension: 'atom', scheme: 'https' },
  ],
  [
    'https://reddit.com/r/programming/rising',
    'subreddit',
    { host: 'reddit.com', subreddit: 'programming', sort: 'rising', scheme: 'https' },
  ],
  [
    'https://reddit.com/r/programming/controversial',
    'subreddit',
    { host: 'reddit.com', subreddit: 'programming', sort: 'controversial', scheme: 'https' },
  ],
  [
    'https://reddit.com/r/programming/best',
    'subreddit',
    { host: 'reddit.com', subreddit: 'programming', sort: 'best', scheme: 'https' },
  ],
  [
    'https://reddit.com/r/programming/top?t=garbage',
    'subreddit',
    { host: 'reddit.com', subreddit: 'programming', sort: 'top', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://reddit.com/R/programming+javascript',
    'subreddit',
    { host: 'reddit.com', subreddit: 'programming+javascript', scheme: 'https' },
  ],
  [
    'https://reddit.com/r/programming/Wiki',
    'wiki',
    { host: 'reddit.com', subreddit: 'programming', scheme: 'https' },
  ],
  [
    'https://reddit.com/User/bob/M/sfwpornnetwork',
    'multireddit',
    { host: 'reddit.com', username: 'bob', multireddit: 'sfwpornnetwork', scheme: 'https' },
  ],
  [
    'https://reddit.com/U/alice/Submitted',
    'submitted',
    { host: 'reddit.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://reddit.com/user/alice/Comments',
    'comments',
    { host: 'reddit.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://www.reddit.com/new/',
    'site-sort',
    { host: 'www.reddit.com', sort: 'new', scheme: 'https' },
  ],
  [
    'https://reddit.com/Domain/example.com',
    'domain',
    { host: 'reddit.com', domain: 'example.com', scheme: 'https' },
  ],
  [
    'https://www.reddit.com/Search?q=typescript',
    'site-search',
    { host: 'www.reddit.com', query: 'typescript', scheme: 'https' },
  ],
  [
    'https://reddit.com/r/programming/Search?q=rust',
    'search',
    { host: 'reddit.com', subreddit: 'programming', query: 'rust', scheme: 'https' },
  ],
  [
    'https://reddit.com/r/AskReddit/Comments/abc123/whats_your_favorite',
    'post',
    { host: 'reddit.com', subreddit: 'AskReddit', postId: 'abc123', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://reddit.com/settings/profile',
  'https://reddit.com/about',
  'https://reddit.com/search',
  'https://reddit.com/r/',
  'https://reddit.com/user',
  'https://reddit.com/r/.rss',
  'https://reddit.com/new/today',
  'https://example.com/r/programming',
  'https://www.reddit.com/subredditsfoo',
]

const feedPageCases: Array<PageCase> = [
  ['https://www.reddit.com/.rss', 'home', { host: 'www.reddit.com', scheme: 'https' }],
  [
    'https://www.reddit.com/top/.rss?t=week',
    'site-sort',
    {
      host: 'www.reddit.com',
      sort: 'top',
      timeframe: 'week',
      scheme: 'https',
    },
  ],
  [
    'https://www.reddit.com/new/.rss',
    'site-sort',
    {
      host: 'www.reddit.com',
      sort: 'new',
      scheme: 'https',
    },
  ],
  [
    'https://www.reddit.com/search.rss?q=rust',
    'site-search',
    {
      host: 'www.reddit.com',
      query: 'rust',
      scheme: 'https',
    },
  ],
  [
    'https://www.reddit.com/r/programming/comments/.rss',
    'subreddit',
    {
      host: 'www.reddit.com',
      subreddit: 'programming',
      scheme: 'https',
    },
  ],
  [
    'https://www.reddit.com/user/alice/comments/.rss',
    'comments',
    {
      host: 'www.reddit.com',
      username: 'alice',
      scheme: 'https',
    },
  ],
  [
    'https://www.reddit.com/r/examplesub/comments/abc123.rss',
    'post',
    {
      host: 'www.reddit.com',
      subreddit: 'examplesub',
      postId: 'abc123',
      extension: 'rss',
      scheme: 'https',
    },
  ],
  [
    'https://www.reddit.com/user/alice/comments/abc123.rss',
    'user-post',
    {
      host: 'www.reddit.com',
      username: 'alice',
      postId: 'abc123',
      extension: 'rss',
      scheme: 'https',
    },
  ],
  [
    'https://www.reddit.com/u/alice/comments/abc123.rss',
    'user-post',
    {
      host: 'www.reddit.com',
      username: 'alice',
      postId: 'abc123',
      extension: 'rss',
      scheme: 'https',
    },
  ],
  [
    'https://www.reddit.com/r/examplesub/comments/abc123.json',
    'post',
    {
      host: 'www.reddit.com',
      subreddit: 'examplesub',
      postId: 'abc123',
      extension: 'json',
      scheme: 'https',
    },
  ],
  [
    'https://www.reddit.com/user/alice/comments/abc123.json',
    'user-post',
    {
      host: 'www.reddit.com',
      username: 'alice',
      postId: 'abc123',
      extension: 'json',
      scheme: 'https',
    },
  ],
  [
    'https://www.reddit.com/u/alice/comments/abc123.json',
    'user-post',
    {
      host: 'www.reddit.com',
      username: 'alice',
      postId: 'abc123',
      extension: 'json',
      scheme: 'https',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.reddit.com/.rss', 'https://www.reddit.com/'],
  ['https://www.reddit.com/top/.rss?t=week', 'https://www.reddit.com/top?t=week'],
  ['https://www.reddit.com/new/.rss', 'https://www.reddit.com/new'],
  ['https://www.reddit.com/search.rss?q=rust', 'https://www.reddit.com/search?q=rust'],
  [
    'https://www.reddit.com/r/examplesub/comments/abc123.rss',
    'https://www.reddit.com/r/examplesub/comments/abc123',
  ],
  [
    'https://www.reddit.com/user/alice/comments/abc123.rss',
    'https://www.reddit.com/user/alice/comments/abc123',
  ],
  ['https://www.reddit.com/.rss?feed=abc123&user=alice', 'https://www.reddit.com/'],
  [
    'https://www.reddit.com/r/examplesub.rss?feed=abc123&user=alice&limit=5',
    'https://www.reddit.com/r/examplesub',
  ],
  ['https://www.reddit.com/.rss?user=alice&#038;feed=abc123', 'https://www.reddit.com/'],
]

describe('reddit', () => {
  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(reddit, [value, key, params], false)
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(reddit, [value, expected], false)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://reddit.com/U/alice/Submitted'
    const page = reddit.readUrl(value)

    expect(page?.key).toBe('submitted')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(reddit, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(reddit.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(reddit, [value, key, params], true)
    })
  })
})
