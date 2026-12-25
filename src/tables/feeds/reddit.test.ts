import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedHint, FeedSpellings } from '../../types.js'
import { reddit } from './reddit.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.reddit.com/.rss', { key: 'reddit:posts' }],
  ['http://www.reddit.com/.rss', { key: 'reddit:posts' }],
  ['https://www.reddit.com/top/.rss', { key: 'reddit:posts' }],
  ['https://www.reddit.com/top/.rss?t=week', { key: 'reddit:posts' }],
  ['https://www.reddit.com/r/examplesub/.rss', { key: 'reddit:subreddit' }],
  ['https://www.reddit.com/r/examplesub.rss', { key: 'reddit:subreddit' }],
  ['https://www.reddit.com/r/examplesub+othersub/.rss', { key: 'reddit:subreddit' }],
  ['https://www.reddit.com/r/examplesub/top/.rss', { key: 'reddit:subreddit' }],
  ['https://www.reddit.com/r/examplesub/top/.rss?t=month', { key: 'reddit:subreddit' }],
  ['https://www.reddit.com/r/examplesub/top/.rss?_=1782881925', { key: 'reddit:subreddit' }],
  ['https://www.reddit.com/user/alice/.rss', { key: 'reddit:user' }],
  ['https://www.reddit.com/domain/example.com/.rss', { key: 'reddit:domain' }],
  ['https://www.reddit.com/user/alice/comments/.rss', { key: 'reddit:user-comments' }],
  ['https://www.reddit.com/r/examplesub/comments/abc123/.rss', { key: 'reddit:post-comments' }],
  ['https://www.reddit.com/user/alice/comments/abc123/.rss', { key: 'reddit:post-comments' }],
  ['https://www.reddit.com/search.rss?q=%22Alice%20Example%22', { key: 'reddit:search' }],
  [
    'https://www.reddit.com/r/examplesub/search.rss?q=rust&restrict_sr=on',
    { key: 'reddit:subreddit-search' },
  ],
  [
    'https://www.reddit.com/r/examplesub/search.rss?restrict_sr=on&q=rust',
    { key: 'reddit:subreddit-search' },
  ],
  ['https://www.reddit.com/r/examplesub/wiki/index.rss', { key: 'reddit:wiki' }],
  ['https://www.reddit.com/subreddits/new/.rss', { key: 'reddit:subreddits' }],
  ['https://www.reddit.com/user/alice/submitted/.rss', { key: 'reddit:user-submitted' }],
  ['https://www.reddit.com/user/alice/m/examplemulti/.rss', { key: 'reddit:multireddit' }],
  ['https://old.reddit.com/r/examplesub/comments/.rss', { key: 'reddit:comments' }],
  ['https://new.reddit.com/user/alice/comments/.rss', { key: 'reddit:user-comments' }],
  ['https://old.reddit.com/r/examplesub/.rss', { key: 'reddit:subreddit' }],
  ['https://new.reddit.com/r/examplesub/.rss', { key: 'reddit:subreddit' }],
  ['https://np.reddit.com/r/examplesub/.rss', { key: 'reddit:subreddit' }],
  ['http://old.reddit.com/r/examplesub/.rss', { key: 'reddit:subreddit' }],
  ['https://old.reddit.com/r/examplesub.rss', { key: 'reddit:subreddit' }],
  ['https://new.reddit.com/r/examplesub.rss', { key: 'reddit:subreddit' }],
  ['https://www.reddit.com/r/examplesub.rss', { key: 'reddit:subreddit' }],
  ['https://old.reddit.com/r/examplesub/top/.rss?t=month', { key: 'reddit:subreddit' }],
  ['https://old.reddit.com/r/examplesub/top/.rss', { key: 'reddit:subreddit' }],
  ['https://old.reddit.com/user/alice/.rss', { key: 'reddit:user' }],
  ['https://old.reddit.com/domain/example.com/.rss', { key: 'reddit:domain' }],
  ['https://old.reddit.com/r/examplesub/comments/abc123/.rss', { key: 'reddit:post-comments' }],
  ['https://old.reddit.com/user/alice/comments/abc123/.rss', { key: 'reddit:post-comments' }],
  [
    'https://old.reddit.com/r/examplesub/search.rss?q=rust&restrict_sr=on',
    { key: 'reddit:subreddit-search' },
  ],
  ['https://old.reddit.com/r/examplesub/wiki/index.rss', { key: 'reddit:wiki' }],
  ['https://old.reddit.com/subreddits/.rss', { key: 'reddit:subreddits' }],
  ['https://old.reddit.com/subreddits/new/.rss', { key: 'reddit:subreddits' }],
  ['https://old.reddit.com/user/alice/submitted/.rss', { key: 'reddit:user-submitted' }],
  ['https://old.reddit.com/user/alice/m/examplemulti/.rss', { key: 'reddit:multireddit' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://reddit.com/.rss', { key: 'reddit:posts' }],
  ['https://reddit.com/r/examplesub.rss', { key: 'reddit:subreddit' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.reddit.com/r/examplesub.rss', 'https://www.reddit.com/r/examplesub/.rss'],
  ['http://www.reddit.com/r/examplesub.rss', 'http://www.reddit.com/r/examplesub/.rss'],
  ['https://old.reddit.com/r/examplesub.rss', 'https://www.reddit.com/r/examplesub/.rss'],
  ['https://new.reddit.com/r/examplesub.rss', 'https://www.reddit.com/r/examplesub/.rss'],
  ['http://old.reddit.com/r/examplesub.rss', 'http://www.reddit.com/r/examplesub/.rss'],
  ['https://www.reddit.com/r/ExampleSub.rss', 'https://www.reddit.com/r/ExampleSub/.rss'],
  [
    'https://www.reddit.com/r/examplesub+othersub.rss',
    'https://www.reddit.com/r/examplesub+othersub/.rss',
  ],
  [
    'https://www.reddit.com/r/examplesub.rss?limit=5',
    'https://www.reddit.com/r/examplesub/.rss?limit=5',
  ],
  [
    'https://old.reddit.com/r/examplesub.rss?limit=5',
    'https://www.reddit.com/r/examplesub/.rss?limit=5',
  ],
  ['https://old.reddit.com/r/examplesub/.rss', 'https://www.reddit.com/r/examplesub/.rss'],
  ['https://new.reddit.com/r/examplesub/.rss', 'https://www.reddit.com/r/examplesub/.rss'],
  ['https://np.reddit.com/r/examplesub/.rss', 'https://www.reddit.com/r/examplesub/.rss'],
  ['http://old.reddit.com/r/examplesub/.rss', 'http://www.reddit.com/r/examplesub/.rss'],
  ['https://www.reddit.com/r/examplesub.rss', 'https://www.reddit.com/r/examplesub/.rss'],
  [
    'https://old.reddit.com/r/examplesub/.rss?limit=5',
    'https://www.reddit.com/r/examplesub/.rss?limit=5',
  ],
  ['https://old.reddit.com/r/examplesub/.rss#top', 'https://www.reddit.com/r/examplesub/.rss#top'],
  ['http://www.reddit.com/r/examplesub/.rss', 'http://www.reddit.com/r/examplesub/.rss'],
  ['https://old.reddit.com/r/examplesub/top/.rss', 'https://www.reddit.com/r/examplesub/top/.rss'],
  ['https://new.reddit.com/r/examplesub/top/.rss', 'https://www.reddit.com/r/examplesub/top/.rss'],
  [
    'https://old.reddit.com/r/examplesub/top/.rss?_=1782881925',
    'https://www.reddit.com/r/examplesub/top/.rss?_=1782881925',
  ],
  ['http://www.reddit.com/r/examplesub/top/.rss', 'http://www.reddit.com/r/examplesub/top/.rss'],
  [
    'http://www.reddit.com/r/examplesub/top/.rss?t=month',
    'http://www.reddit.com/r/examplesub/top/.rss?t=month',
  ],
  [
    'https://www.reddit.com/r/examplesub/top/.rss?t=month&limit=5',
    'https://www.reddit.com/r/examplesub/top/.rss?t=month&limit=5',
  ],
  [
    'https://old.reddit.com/r/examplesub/comments/.rss',
    'https://www.reddit.com/r/examplesub/comments/.rss',
  ],
  [
    'https://new.reddit.com/r/examplesub/comments/.rss',
    'https://www.reddit.com/r/examplesub/comments/.rss',
  ],
  [
    'http://www.reddit.com/r/examplesub/comments/.rss',
    'http://www.reddit.com/r/examplesub/comments/.rss',
  ],
  [
    'https://old.reddit.com/r/examplesub/comments/abc123/.rss',
    'https://www.reddit.com/r/examplesub/comments/abc123/.rss',
  ],
  [
    'http://www.reddit.com/r/examplesub/comments/abc123/.rss',
    'http://www.reddit.com/r/examplesub/comments/abc123/.rss',
  ],
  [
    'https://old.reddit.com/user/alice/comments/abc123/.rss',
    'https://www.reddit.com/user/alice/comments/abc123/.rss',
  ],
  [
    'https://new.reddit.com/user/alice/comments/.rss',
    'https://www.reddit.com/user/alice/comments/.rss',
  ],
  [
    'https://old.reddit.com/user/alice/submitted/.rss',
    'https://www.reddit.com/user/alice/submitted/.rss',
  ],
  [
    'https://old.reddit.com/user/alice/m/examplemulti/.rss',
    'https://www.reddit.com/user/alice/m/examplemulti/.rss',
  ],
  ['https://old.reddit.com/user/alice/.rss', 'https://www.reddit.com/user/alice/.rss'],
  ['http://www.reddit.com/user/alice/.rss', 'http://www.reddit.com/user/alice/.rss'],
  [
    'https://old.reddit.com/domain/example.com/.rss',
    'https://www.reddit.com/domain/example.com/.rss',
  ],
  [
    'https://old.reddit.com/r/examplesub/wiki/index.rss',
    'https://www.reddit.com/r/examplesub/wiki/index.rss',
  ],
  ['https://old.reddit.com/subreddits/.rss', 'https://www.reddit.com/subreddits/.rss'],
  ['https://old.reddit.com/subreddits/new/.rss', 'https://www.reddit.com/subreddits/new/.rss'],
  [
    'https://old.reddit.com/r/examplesub/search.rss?q=rust&restrict_sr=on',
    'https://www.reddit.com/r/examplesub/search.rss?q=rust&restrict_sr=on',
  ],
  [
    'http://www.reddit.com/r/examplesub/search.rss?q=rust&restrict_sr=on',
    'http://www.reddit.com/r/examplesub/search.rss?q=rust&restrict_sr=on',
  ],
  [
    'https://www.reddit.com/r/examplesub/search.rss?restrict_sr=on&q=rust',
    'https://www.reddit.com/r/examplesub/search.rss?q=rust&restrict_sr=on',
  ],
  [
    'http://www.reddit.com/search.rss?q=typescript',
    'http://www.reddit.com/search.rss?q=typescript',
  ],
  ['http://www.reddit.com/.rss', 'http://www.reddit.com/.rss'],
  ['http://www.reddit.com/top/.rss?t=week', 'http://www.reddit.com/top/.rss?t=week'],
  [
    'https://www.reddit.com/top/.rss?t=week&limit=5',
    'https://www.reddit.com/top/.rss?t=week&limit=5',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://reddit.com/r/examplesub.rss', 'https://www.reddit.com/r/examplesub/.rss'],
  ['https://reddit.com/r/examplesub/.rss', 'https://www.reddit.com/r/examplesub/.rss'],
  ['http://reddit.com/r/examplesub/.rss', 'http://www.reddit.com/r/examplesub/.rss'],
  ['https://reddit.com/r/examplesub/top/.rss', 'https://www.reddit.com/r/examplesub/top/.rss'],
  [
    'https://reddit.com/r/examplesub/top/.rss?t=month',
    'https://www.reddit.com/r/examplesub/top/.rss?t=month',
  ],
  [
    'https://reddit.com/r/examplesub/comments/.rss',
    'https://www.reddit.com/r/examplesub/comments/.rss',
  ],
  [
    'https://reddit.com/r/examplesub/comments/abc123/.rss',
    'https://www.reddit.com/r/examplesub/comments/abc123/.rss',
  ],
  [
    'https://reddit.com/user/alice/comments/abc123/.rss',
    'https://www.reddit.com/user/alice/comments/abc123/.rss',
  ],
  [
    'https://reddit.com/user/alice/comments/.rss',
    'https://www.reddit.com/user/alice/comments/.rss',
  ],
  [
    'https://reddit.com/user/alice/submitted/.rss',
    'https://www.reddit.com/user/alice/submitted/.rss',
  ],
  [
    'https://reddit.com/user/alice/m/examplemulti/.rss',
    'https://www.reddit.com/user/alice/m/examplemulti/.rss',
  ],
  ['https://reddit.com/user/alice/.rss', 'https://www.reddit.com/user/alice/.rss'],
  ['https://reddit.com/domain/example.com/.rss', 'https://www.reddit.com/domain/example.com/.rss'],
  [
    'https://reddit.com/r/examplesub/wiki/index.rss',
    'https://www.reddit.com/r/examplesub/wiki/index.rss',
  ],
  ['https://reddit.com/subreddits/.rss', 'https://www.reddit.com/subreddits/.rss'],
  ['https://reddit.com/subreddits/new/.rss', 'https://www.reddit.com/subreddits/new/.rss'],
  [
    'https://reddit.com/r/examplesub/search.rss?q=rust&restrict_sr=on',
    'https://www.reddit.com/r/examplesub/search.rss?q=rust&restrict_sr=on',
  ],
  ['https://reddit.com/search.rss?q=typescript', 'https://www.reddit.com/search.rss?q=typescript'],
  ['https://reddit.com/.rss', 'https://www.reddit.com/.rss'],
  ['https://reddit.com/top/.rss', 'https://www.reddit.com/top/.rss'],
  ['https://reddit.com/top/.rss?t=week', 'https://www.reddit.com/top/.rss?t=week'],
]

const feedMainUrls: Array<string> = [
  'https://www.reddit.com/.rss?limit=5',
  'https://www.reddit.com/top/.rss?t=week',
  'https://www.reddit.com/r/examplesub/.rss?limit=5',
  'https://www.reddit.com/r/examplesub%2Bothersub/.rss',
  'https://www.reddit.com/r/examplesub/top/.rss?_=1782881925',
  'https://www.reddit.com/r/examplesub/top/.rss?t=month',
  'https://www.reddit.com/r/examplesub/comments/.rss?limit=5',
  'https://www.reddit.com/r/examplesub/comments/abc123/.rss?limit=5',
  'https://www.reddit.com/user/alice/.rss?limit=5',
  'https://www.reddit.com/search.rss?q=typescript',
  'https://www.reddit.com/search.rss?q=%22Alice%20Example%22',
  'https://www.reddit.com/search.rss?q=typescript&sort=new',
  'https://www.reddit.com/r/examplesub/search.rss?q=rust&restrict_sr=on',
  'https://www.reddit.com/r/examplesub/search.rss?q=rust&restrict_sr=on&sort=new',
]

const feedTrailingSlashUrls: Array<string> = [
  'https://www.reddit.com/.rss/',
  'https://www.reddit.com/r/examplesub/.rss/',
  'https://www.reddit.com/r/examplesub.rss/',
  'https://www.reddit.com/r/examplesub/top/.rss/',
]

const feedPageUrls: Array<string> = [
  'https://www.reddit.com/',
  'https://www.reddit.com/r/examplesub',
  'https://www.reddit.com/r/examplesub/',
  'https://old.reddit.com/r/examplesub/',
  'http://reddit.com/r/examplesub/top',
  'https://www.reddit.com/r/examplesub/comments/abc123/some_title',
  'https://www.reddit.com/user/alice/',
  'https://www.reddit.com/search?q=typescript',
]

describe('reddit', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(reddit, [value, expected], false)
    })

    it('should return the comments hint and not a subreddit sorted by comments', () => {
      const value = 'https://www.reddit.com/r/examplesub/comments/.rss'
      const expected: FeedHint = { key: 'reddit:comments' }

      expect(reddit.getFeedHint(value)).toEqual(expected)
    })

    it('should return the subreddits hint and not the posts sorted by subreddits', () => {
      const value = 'https://www.reddit.com/subreddits/.rss'
      const expected: FeedHint = { key: 'reddit:subreddits' }

      expect(reddit.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a subreddit page', () => {
      const value = 'https://www.reddit.com/r/examplesub/'

      expect(reddit.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://www.reddit.com/r/examplesub/comments/abc123/some_title'

      expect(reddit.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user page', () => {
      const value = 'https://www.reddit.com/user/alice/'

      expect(reddit.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a site search page', () => {
      const value = 'https://www.reddit.com/search?q=typescript'

      expect(reddit.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a site search feed without a query', () => {
      const value = 'https://www.reddit.com/search.rss'

      expect(reddit.getFeedHint(value)).toBeUndefined()
    })

    it('should read the home feed on the old host', () => {
      const value = 'https://old.reddit.com/.rss'

      expect(reddit.getFeedHint(value)).toEqual({ key: 'reddit:posts' })
    })

    it('should return undefined for a subdomain the table does not list', () => {
      const value = 'https://blog.reddit.com/r/examplesub/.rss'

      expect(reddit.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/r/examplesub/.rss'

      expect(reddit.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a string that is no URL', () => {
      const value = 'not-a-url'

      expect(reddit.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(reddit, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the home feed', () => {
      const expected = 'https://www.reddit.com/.rss'

      expect(reddit.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the site feed of a sort', () => {
      const value = { sort: 'top' }
      const expected = 'https://www.reddit.com/top/.rss'

      expect(reddit.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the site feed of a sort and a timeframe', () => {
      const value = {
        sort: 'top',
        timeframe: 'week',
      }
      const expected = 'https://www.reddit.com/top/.rss?t=week'

      expect(reddit.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the feed of a subreddit', () => {
      const value = { subreddit: 'examplesub' }
      const expected = 'https://www.reddit.com/r/examplesub/.rss'

      expect(reddit.getFeedUrl('subreddit', { values: value })).toBe(expected)
    })

    it('should build the feed of a subreddit and a sort', () => {
      const value = {
        subreddit: 'examplesub',
        sort: 'top',
      }
      const expected = 'https://www.reddit.com/r/examplesub/top/.rss'

      expect(reddit.getFeedUrl('subreddit', { values: value })).toBe(expected)
    })

    it('should build the feed of a subreddit, a sort and a timeframe', () => {
      const value = {
        subreddit: 'examplesub',
        sort: 'top',
        timeframe: 'month',
      }
      const expected = 'https://www.reddit.com/r/examplesub/top/.rss?t=month'

      expect(reddit.getFeedUrl('subreddit', { values: value })).toBe(expected)
    })

    it('should build the plain subreddit feed for an undefined sort and timeframe', () => {
      const value = {
        subreddit: 'examplesub',
        sort: undefined,
        timeframe: undefined,
      }
      const expected = 'https://www.reddit.com/r/examplesub/.rss'

      expect(reddit.getFeedUrl('subreddit', { values: value })).toBe(expected)
    })

    it('should build the comments feed of a subreddit', () => {
      const value = { subreddit: 'examplesub' }
      const expected = 'https://www.reddit.com/r/examplesub/comments/.rss'

      expect(reddit.getFeedUrl('comments', { values: value })).toBe(expected)
    })

    it('should build the comments feed of a subreddit post', () => {
      const value = {
        subreddit: 'examplesub',
        postId: 'abc123',
      }
      const expected = 'https://www.reddit.com/r/examplesub/comments/abc123/.rss'

      expect(reddit.getFeedUrl('post-comments', { values: value })).toBe(expected)
    })

    it('should build the comments feed of a profile post', () => {
      const value = {
        username: 'alice',
        postId: 'abc123',
      }
      const expected = 'https://www.reddit.com/user/alice/comments/abc123/.rss'

      expect(reddit.getFeedUrl('post-comments', { values: value })).toBe(expected)
    })

    it('should build the feed of a multireddit', () => {
      const value = {
        username: 'alice',
        multireddit: 'examplemulti',
      }
      const expected = 'https://www.reddit.com/user/alice/m/examplemulti/.rss'

      expect(reddit.getFeedUrl('multireddit', { values: value })).toBe(expected)
    })

    it('should build the submitted feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://www.reddit.com/user/alice/submitted/.rss'

      expect(reddit.getFeedUrl('user-submitted', { values: value })).toBe(expected)
    })

    it('should build the comments feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://www.reddit.com/user/alice/comments/.rss'

      expect(reddit.getFeedUrl('user-comments', { values: value })).toBe(expected)
    })

    it('should build the feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://www.reddit.com/user/alice/.rss'

      expect(reddit.getFeedUrl('user', { values: value })).toBe(expected)
    })

    it('should build the feed of a domain', () => {
      const value = { domain: 'example.com' }
      const expected = 'https://www.reddit.com/domain/example.com/.rss'

      expect(reddit.getFeedUrl('domain', { values: value })).toBe(expected)
    })

    it('should build the feed of the subreddit list', () => {
      const expected = 'https://www.reddit.com/subreddits/.rss'

      expect(reddit.getFeedUrl('subreddits')).toBe(expected)
    })

    it('should build the feed of the subreddit list and a sort', () => {
      const value = { sort: 'new' }
      const expected = 'https://www.reddit.com/subreddits/new/.rss'

      expect(reddit.getFeedUrl('subreddits', { values: value })).toBe(expected)
    })

    it('should build the wiki feed of a subreddit', () => {
      const value = { subreddit: 'examplesub' }
      const expected = 'https://www.reddit.com/r/examplesub/wiki/index.rss'

      expect(reddit.getFeedUrl('wiki', { values: value })).toBe(expected)
    })

    it('should build the feed of a site search', () => {
      const value = { query: 'typescript' }
      const expected = 'https://www.reddit.com/search.rss?q=typescript'

      expect(reddit.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should build the feed of a subreddit search', () => {
      const value = {
        subreddit: 'examplesub',
        query: 'rust',
      }
      const expected = 'https://www.reddit.com/r/examplesub/search.rss?q=rust&restrict_sr=on'

      expect(reddit.getFeedUrl('subreddit-search', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a subreddit with its hint', () => {
      const value = { subreddit: 'examplesub' }
      const expected: FeedEntry = {
        uri: 'https://www.reddit.com/r/examplesub/.rss',
        hint: { key: 'reddit:subreddit' },
      }

      expect(reddit.getFeedEntry('subreddit', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return both www spellings of a subreddit feed, the main URL first', () => {
      const value = { subreddit: 'examplesub' }
      const expected: FeedSpellings = {
        uri: [
          'https://www.reddit.com/r/examplesub/.rss',
          'https://www.reddit.com/r/examplesub.rss',
        ],
        hint: { key: 'reddit:subreddit' },
      }

      expect(reddit.getFeedSpellings('subreddit', { values: value })).toEqual(expected)
    })

    it('should return the one spelling of a user feed', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://www.reddit.com/user/alice/.rss',
        hint: { key: 'reddit:user' },
      }

      expect(reddit.getFeedSpellings('user', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(reddit, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(reddit, [value, value], false)
    })

    it.each(feedTrailingSlashUrls)('should return undefined for %s, a trailing slash', (value) => {
      expect(reddit.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedPageUrls)('should return undefined for the page %s', (value) => {
      expect(reddit.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should write the home feed on the old host as the www feed', () => {
      const value = 'https://old.reddit.com/.rss'

      expect(reddit.getMainFeedUrl(value)).toBe('https://www.reddit.com/.rss')
    })

    it('should write a sorted feed on the old host as the www feed', () => {
      const value = 'https://old.reddit.com/top/.rss?t=week'

      expect(reddit.getMainFeedUrl(value)).toBe('https://www.reddit.com/top/.rss?t=week')
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'https://example.com/r/examplesub.rss'

      expect(reddit.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a main URL in another letter case', () => {
      const value = 'https://www.reddit.com/R/examplesub/.rss'

      expect(reddit.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(reddit, [value, expected], true)
      })
    })
  })
})
