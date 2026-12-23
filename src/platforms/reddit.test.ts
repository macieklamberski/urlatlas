import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'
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
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(reddit, [value, expected], false)
    })

    it('should return the comments hint and not a subreddit sorted by comments', () => {
      const value = 'https://www.reddit.com/r/examplesub/comments/.rss'
      const expected: FeedHint = { key: 'reddit:comments' }

      expect(reddit.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the subreddits hint and not the posts sorted by subreddits', () => {
      const value = 'https://www.reddit.com/subreddits/.rss'
      const expected: FeedHint = { key: 'reddit:subreddits' }

      expect(reddit.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a subreddit page', () => {
      const value = 'https://www.reddit.com/r/examplesub/'

      expect(reddit.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://www.reddit.com/r/examplesub/comments/abc123/some_title'

      expect(reddit.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user page', () => {
      const value = 'https://www.reddit.com/user/alice/'

      expect(reddit.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a site search page', () => {
      const value = 'https://www.reddit.com/search?q=typescript'

      expect(reddit.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a site search feed without a query', () => {
      const value = 'https://www.reddit.com/search.rss'

      expect(reddit.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should read the home feed on the old host', () => {
      const value = 'https://old.reddit.com/.rss'

      expect(reddit.feeds.getFeedHint(value)).toEqual({ key: 'reddit:posts' })
    })

    it('should return undefined for a subdomain the table does not list', () => {
      const value = 'https://blog.reddit.com/r/examplesub/.rss'

      expect(reddit.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/r/examplesub/.rss'

      expect(reddit.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a string that is no URL', () => {
      const value = 'not-a-url'

      expect(reddit.feeds.getFeedHint(value)).toBeUndefined()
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

      expect(reddit.feeds.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the site feed of a sort', () => {
      const value = { sort: 'top' }
      const expected = 'https://www.reddit.com/top/.rss'

      expect(reddit.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the site feed of a sort and a timeframe', () => {
      const value = {
        sort: 'top',
        timeframe: 'week',
      }
      const expected = 'https://www.reddit.com/top/.rss?t=week'

      expect(reddit.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the feed of a subreddit', () => {
      const value = { subreddit: 'examplesub' }
      const expected = 'https://www.reddit.com/r/examplesub/.rss'

      expect(reddit.feeds.getFeedUrl('subreddit', { values: value })).toBe(expected)
    })

    it('should build the feed of a subreddit and a sort', () => {
      const value = {
        subreddit: 'examplesub',
        sort: 'top',
      }
      const expected = 'https://www.reddit.com/r/examplesub/top/.rss'

      expect(reddit.feeds.getFeedUrl('subreddit', { values: value })).toBe(expected)
    })

    it('should build the feed of a subreddit, a sort and a timeframe', () => {
      const value = {
        subreddit: 'examplesub',
        sort: 'top',
        timeframe: 'month',
      }
      const expected = 'https://www.reddit.com/r/examplesub/top/.rss?t=month'

      expect(reddit.feeds.getFeedUrl('subreddit', { values: value })).toBe(expected)
    })

    it('should build the plain subreddit feed for an undefined sort and timeframe', () => {
      const value = {
        subreddit: 'examplesub',
        sort: undefined,
        timeframe: undefined,
      }
      const expected = 'https://www.reddit.com/r/examplesub/.rss'

      expect(reddit.feeds.getFeedUrl('subreddit', { values: value })).toBe(expected)
    })

    it('should build the comments feed of a subreddit', () => {
      const value = { subreddit: 'examplesub' }
      const expected = 'https://www.reddit.com/r/examplesub/comments/.rss'

      expect(reddit.feeds.getFeedUrl('comments', { values: value })).toBe(expected)
    })

    it('should build the comments feed of a subreddit post', () => {
      const value = {
        subreddit: 'examplesub',
        postId: 'abc123',
      }
      const expected = 'https://www.reddit.com/r/examplesub/comments/abc123/.rss'

      expect(reddit.feeds.getFeedUrl('post-comments', { values: value })).toBe(expected)
    })

    it('should build the comments feed of a profile post', () => {
      const value = {
        username: 'alice',
        postId: 'abc123',
      }
      const expected = 'https://www.reddit.com/user/alice/comments/abc123/.rss'

      expect(reddit.feeds.getFeedUrl('post-comments', { values: value })).toBe(expected)
    })

    it('should build the feed of a multireddit', () => {
      const value = {
        username: 'alice',
        multireddit: 'examplemulti',
      }
      const expected = 'https://www.reddit.com/user/alice/m/examplemulti/.rss'

      expect(reddit.feeds.getFeedUrl('multireddit', { values: value })).toBe(expected)
    })

    it('should build the submitted feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://www.reddit.com/user/alice/submitted/.rss'

      expect(reddit.feeds.getFeedUrl('user-submitted', { values: value })).toBe(expected)
    })

    it('should build the comments feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://www.reddit.com/user/alice/comments/.rss'

      expect(reddit.feeds.getFeedUrl('user-comments', { values: value })).toBe(expected)
    })

    it('should build the feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://www.reddit.com/user/alice/.rss'

      expect(reddit.feeds.getFeedUrl('user', { values: value })).toBe(expected)
    })

    it('should build the feed of a domain', () => {
      const value = { domain: 'example.com' }
      const expected = 'https://www.reddit.com/domain/example.com/.rss'

      expect(reddit.feeds.getFeedUrl('domain', { values: value })).toBe(expected)
    })

    it('should build the feed of the subreddit list', () => {
      const expected = 'https://www.reddit.com/subreddits/.rss'

      expect(reddit.feeds.getFeedUrl('subreddits')).toBe(expected)
    })

    it('should build the feed of the subreddit list and a sort', () => {
      const value = { sort: 'new' }
      const expected = 'https://www.reddit.com/subreddits/new/.rss'

      expect(reddit.feeds.getFeedUrl('subreddits', { values: value })).toBe(expected)
    })

    it('should build the wiki feed of a subreddit', () => {
      const value = { subreddit: 'examplesub' }
      const expected = 'https://www.reddit.com/r/examplesub/wiki/index.rss'

      expect(reddit.feeds.getFeedUrl('wiki', { values: value })).toBe(expected)
    })

    it('should build the feed of a site search', () => {
      const value = { query: 'typescript' }
      const expected = 'https://www.reddit.com/search.rss?q=typescript'

      expect(reddit.feeds.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should build the feed of a subreddit search', () => {
      const value = {
        subreddit: 'examplesub',
        query: 'rust',
      }
      const expected = 'https://www.reddit.com/r/examplesub/search.rss?q=rust&restrict_sr=on'

      expect(reddit.feeds.getFeedUrl('subreddit-search', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a subreddit with its hint', () => {
      const value = { subreddit: 'examplesub' }
      const expected: FeedEntry = {
        uri: 'https://www.reddit.com/r/examplesub/.rss',
        hint: { key: 'reddit:subreddit' },
      }

      expect(reddit.feeds.getFeedEntry('subreddit', { values: value })).toEqual(expected)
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

      expect(reddit.feeds.getFeedSpellings('subreddit', { values: value })).toEqual(expected)
    })

    it('should return the one spelling of a user feed', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://www.reddit.com/user/alice/.rss',
        hint: { key: 'reddit:user' },
      }

      expect(reddit.feeds.getFeedSpellings('user', { values: value })).toEqual(expected)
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
      expect(getMainFeedUrl(value, [reddit])).toBeUndefined()
    })

    it.each(feedPageUrls)('should return undefined for the page %s', (value) => {
      expect(getMainFeedUrl(value, [reddit])).toBeUndefined()
    })

    it('should write the home feed on the old host as the www feed', () => {
      const value = 'https://old.reddit.com/.rss'

      expect(getMainFeedUrl(value, [reddit])).toBe('https://www.reddit.com/.rss')
    })

    it('should write a sorted feed on the old host as the www feed', () => {
      const value = 'https://old.reddit.com/top/.rss?t=week'

      expect(getMainFeedUrl(value, [reddit])).toBe('https://www.reddit.com/top/.rss?t=week')
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'https://example.com/r/examplesub.rss'

      expect(getMainFeedUrl(value, [reddit])).toBeUndefined()
    })

    it('should return undefined for a main URL in another letter case', () => {
      const value = 'https://www.reddit.com/R/examplesub/.rss'

      expect(getMainFeedUrl(value, [reddit])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(reddit, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
      expectRead(reddit.pages, [value, key, params], false)
    })

    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expectMainUrl(reddit.pages, [value, expected], false)
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://reddit.com/U/alice/Submitted'
      const page = reddit.pages.readUrl(value)

      expect(page?.key).toBe('submitted')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(reddit.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(reddit.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(reddit.pages, [value, key, params], true)
      })
    })
  })
})
