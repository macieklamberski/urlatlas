import { describe, expect, it } from 'bun:test'
import type { FaviconEntry, FeedEntry, FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type {
  FeedClaimCase,
  FeedMainUrlCase,
  PageCase,
  PlayerCase,
  PlayerMainUrlCase,
} from './cases.js'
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
  ['http://old.reddit.com/r/examplesub/.rss', { key: 'reddit:subreddit' }],
  ['https://old.reddit.com/r/examplesub.rss', { key: 'reddit:subreddit' }],
  ['https://new.reddit.com/r/examplesub.rss', { key: 'reddit:subreddit' }],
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
  ['http://www.reddit.com/r/examplesub.rss', 'https://www.reddit.com/r/examplesub/.rss'],
  ['https://old.reddit.com/r/examplesub.rss', 'https://www.reddit.com/r/examplesub/.rss'],
  ['https://new.reddit.com/r/examplesub.rss', 'https://www.reddit.com/r/examplesub/.rss'],
  ['http://old.reddit.com/r/examplesub.rss', 'https://www.reddit.com/r/examplesub/.rss'],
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
  ['http://old.reddit.com/r/examplesub/.rss', 'https://www.reddit.com/r/examplesub/.rss'],
  [
    'https://old.reddit.com/r/examplesub/.rss?limit=5',
    'https://www.reddit.com/r/examplesub/.rss?limit=5',
  ],
  ['https://old.reddit.com/r/examplesub/.rss#top', 'https://www.reddit.com/r/examplesub/.rss#top'],
  ['http://www.reddit.com/r/examplesub/.rss', 'https://www.reddit.com/r/examplesub/.rss'],
  ['https://old.reddit.com/r/examplesub/top/.rss', 'https://www.reddit.com/r/examplesub/top/.rss'],
  ['https://new.reddit.com/r/examplesub/top/.rss', 'https://www.reddit.com/r/examplesub/top/.rss'],
  [
    'https://old.reddit.com/r/examplesub/top/.rss?_=1782881925',
    'https://www.reddit.com/r/examplesub/top/.rss?_=1782881925',
  ],
  ['http://www.reddit.com/r/examplesub/top/.rss', 'https://www.reddit.com/r/examplesub/top/.rss'],
  [
    'http://www.reddit.com/r/examplesub/top/.rss?t=month',
    'https://www.reddit.com/r/examplesub/top/.rss?t=month',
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
    'https://www.reddit.com/r/examplesub/comments/.rss',
  ],
  [
    'https://old.reddit.com/r/examplesub/comments/abc123/.rss',
    'https://www.reddit.com/r/examplesub/comments/abc123/.rss',
  ],
  [
    'http://www.reddit.com/r/examplesub/comments/abc123/.rss',
    'https://www.reddit.com/r/examplesub/comments/abc123/.rss',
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
  ['http://www.reddit.com/user/alice/.rss', 'https://www.reddit.com/user/alice/.rss'],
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
    'https://www.reddit.com/r/examplesub/search.rss?q=rust&restrict_sr=on',
  ],
  [
    'https://www.reddit.com/r/examplesub/search.rss?restrict_sr=on&q=rust',
    'https://www.reddit.com/r/examplesub/search.rss?q=rust&restrict_sr=on',
  ],
  [
    'http://www.reddit.com/search.rss?q=typescript',
    'https://www.reddit.com/search.rss?q=typescript',
  ],
  ['http://www.reddit.com/.rss', 'https://www.reddit.com/.rss'],
  ['http://www.reddit.com/top/.rss?t=week', 'https://www.reddit.com/top/.rss?t=week'],
  [
    'https://www.reddit.com/top/.rss?t=week&limit=5',
    'https://www.reddit.com/top/.rss?t=week&limit=5',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://reddit.com/r/examplesub.rss', 'https://www.reddit.com/r/examplesub/.rss'],
  ['https://reddit.com/r/examplesub/.rss', 'https://www.reddit.com/r/examplesub/.rss'],
  ['http://reddit.com/r/examplesub/.rss', 'https://www.reddit.com/r/examplesub/.rss'],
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
  'https://www.reddit.com/.rss',
  'https://www.reddit.com/.rss?limit=5',
  'https://www.reddit.com/top/.rss',
  'https://www.reddit.com/top/.rss?t=week',
  'https://www.reddit.com/r/examplesub/.rss',
  'https://www.reddit.com/r/examplesub/.rss?limit=5',
  'https://www.reddit.com/r/examplesub%2Bothersub/.rss',
  'https://www.reddit.com/r/examplesub/top/.rss',
  'https://www.reddit.com/r/examplesub/top/.rss?_=1782881925',
  'https://www.reddit.com/r/examplesub/top/.rss?t=month',
  'https://www.reddit.com/r/examplesub/comments/.rss',
  'https://www.reddit.com/r/examplesub/comments/.rss?limit=5',
  'https://www.reddit.com/r/examplesub/comments/abc123/.rss',
  'https://www.reddit.com/r/examplesub/comments/abc123/.rss?limit=5',
  'https://www.reddit.com/user/alice/comments/abc123/.rss',
  'https://www.reddit.com/user/alice/comments/.rss',
  'https://www.reddit.com/user/alice/submitted/.rss',
  'https://www.reddit.com/user/alice/m/examplemulti/.rss',
  'https://www.reddit.com/user/alice/.rss',
  'https://www.reddit.com/user/alice/.rss?limit=5',
  'https://www.reddit.com/domain/example.com/.rss',
  'https://www.reddit.com/search.rss?q=typescript',
  'https://www.reddit.com/search.rss?q=%22Alice%20Example%22',
  'https://www.reddit.com/search.rss?q=typescript&sort=new',
  'https://www.reddit.com/r/examplesub/search.rss?q=rust&restrict_sr=on',
  'https://www.reddit.com/r/examplesub/search.rss?q=rust&restrict_sr=on&sort=new',
  'https://www.reddit.com/r/examplesub/wiki/index.rss',
  'https://www.reddit.com/subreddits/.rss',
  'https://www.reddit.com/subreddits/new/.rss',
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
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  [
    'https://embed.reddit.com/r/UFOs/comments/1ud4vfe/',
    'post',
    { subreddit: 'UFOs', postId: '1ud4vfe' },
  ],
  [
    'https://www.reddit.com/r/pics/comments/dq4m1v/my_garden/',
    'post',
    {
      scheme: 'https',
      host: 'www.reddit.com',
      subreddit: 'pics',
      postId: 'dq4m1v',
      slug: 'my_garden',
    },
  ],
  [
    'https://www.redditmedia.com/r/Birdwatching/comments/1x9y8z7/heron_at_dawn/?embed=true',
    'post',
    {
      scheme: 'https',
      host: 'www.redditmedia.com',
      subreddit: 'Birdwatching',
      postId: '1x9y8z7',
      slug: 'heron_at_dawn',
    },
  ],
  [
    'https://embed.reddit.com/user/60MWPodcast/comments/g8z4uw/',
    'post',
    { username: '60MWPodcast', postId: 'g8z4uw' },
  ],
  [
    'https://www.reddit.com/u/photo_poster/comments/hj7k2p/a_long_exposure_test/',
    'post',
    {
      scheme: 'https',
      host: 'www.reddit.com',
      username: 'photo_poster',
      postId: 'hj7k2p',
      slug: 'a_long_exposure_test',
    },
  ],
  [
    'https://embed.reddit.com/r/AskReddit/comments/7to7sv/comment/dte5keg/',
    'comment',
    { subreddit: 'AskReddit', postId: '7to7sv', commentId: 'dte5keg' },
  ],
  [
    'https://www.reddit.com/r/AskSample/comments/mn5r3t/what_is_this/dxyz123/',
    'comment',
    {
      scheme: 'https',
      host: 'www.reddit.com',
      subreddit: 'AskSample',
      postId: 'mn5r3t',
      slug: 'what_is_this',
      commentId: 'dxyz123',
    },
  ],
  [
    'https://old.reddit.com/u/photo_poster/comments/hj7k2p/comment/dxyz123/',
    'comment',
    {
      scheme: 'https',
      host: 'old.reddit.com',
      username: 'photo_poster',
      postId: 'hj7k2p',
      commentId: 'dxyz123',
    },
  ],
  ['https://embed.reddit.com/r/UFOs/', 'subreddit', { subreddit: 'UFOs' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.reddit.com/r/pics',
    'subreddit',
    { scheme: 'https', host: 'www.reddit.com', subreddit: 'pics' },
  ],
  [
    'https://embed.reddit.com/r/UFOs/comments/1ud4vfe',
    'post',
    { subreddit: 'UFOs', postId: '1ud4vfe' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.reddit.com/r/pics/wiki/index/',
  'https://www.reddit.com/r/pics/comments/',
  'https://www.reddit.com/x/pics/comments/dq4m1v/my_garden/',
  'https://www.reddit.com/user/photo_poster/',
  'https://g.redditmedia.com/f1cqmjhrnoshoediji58x/poster.jpg',
  'https://reddit.com.evil.test/r/pics/comments/dq4m1v/my_garden/',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.redditmedia.com/r/Birdwatching/comments/1x9y8z7/heron_at_dawn/?ref_source=embed&ref=share&embed=true',
    'https://embed.reddit.com/r/Birdwatching/comments/1x9y8z7/',
  ],
  [
    'https://www.reddit.com/r/AskReddit/comments/7to7sv/some_slug/dte5keg/',
    'https://embed.reddit.com/r/AskReddit/comments/7to7sv/comment/dte5keg/',
  ],
  [
    'https://www.reddit.com/u/photo_poster/comments/hj7k2p/a_long_exposure_test/',
    'https://embed.reddit.com/user/photo_poster/comments/hj7k2p/',
  ],
  [
    'https://reddit.com/r/pics%2F..%2Fadmin/comments/dq4m1v/my_garden/',
    'https://embed.reddit.com/r/pics%2F..%2Fadmin/comments/dq4m1v/',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://www.reddit.com/r/pics', 'https://embed.reddit.com/r/pics/'],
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

    it('should return undefined for the home feed on the old host', () => {
      const value = 'https://old.reddit.com/.rss'

      expect(reddit.feeds.getFeedHint(value)).toBeUndefined()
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

    it('should encode a site search query', () => {
      const value = { query: 'rust & go' }
      const expected = 'https://www.reddit.com/search.rss?q=rust%20%26%20go'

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

    it('should encode a subreddit search query', () => {
      const value = {
        subreddit: 'examplesub',
        query: 'rust & go',
      }
      const expected =
        'https://www.reddit.com/r/examplesub/search.rss?q=rust%20%26%20go&restrict_sr=on'

      expect(reddit.feeds.getFeedUrl('subreddit-search', { values: value })).toBe(expected)
    })

    it('should return undefined for a subreddit feed without a subreddit', () => {
      const value = {}

      expect(reddit.feeds.getFeedUrl('subreddit', { values: value })).toBeUndefined()
    })

    it('should return undefined for a post comments feed without a subreddit or a username', () => {
      const value = { postId: 'abc123' }

      expect(reddit.feeds.getFeedUrl('post-comments', { values: value })).toBeUndefined()
    })

    it('should return undefined for a site search without a query', () => {
      const value = {}

      expect(reddit.feeds.getFeedUrl('search', { values: value })).toBeUndefined()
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

    it('should return undefined for the home feed on the old host', () => {
      const value = 'https://old.reddit.com/.rss'

      expect(getMainFeedUrl(value, [reddit])).toBeUndefined()
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'https://example.com/r/examplesub.rss'

      expect(getMainFeedUrl(value, [reddit])).toBeUndefined()
    })

    it('should return undefined for an alias with credentials', () => {
      const value = 'https://alice:secret@old.reddit.com/r/examplesub/.rss'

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

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(reddit.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(reddit.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(reddit.embeds, [value, expected], false)
    })

    it('should build the player of a post from the values of its page', () => {
      const value = reddit.pages.readUrl('https://www.reddit.com/r/pics/comments/dq4m1v/my_garden/')
      const expected = 'https://embed.reddit.com/r/pics/comments/dq4m1v/'

      expect(reddit.embeds.buildUrl('post', value?.values)).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
        expectRead(reddit.embeds, [value, key, params], true)
      })

      it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainUrl(reddit.embeds, [value, expected], true)
      })
    })
  })

  describe('favicons', () => {
    it('should build the about URL of a subreddit with its pointers in order', () => {
      const value = { subreddit: 'rust' }
      const expected: FaviconEntry = {
        uri: 'https://www.reddit.com/r/rust/about.json',
        key: 'api',
        pointers: ['/data/community_icon', '/data/icon_img'],
      }

      expect(reddit.favicons.getFaviconEntry('api', { values: value })).toEqual(expected)
    })

    it('should build the about URL of a user with its pointers in order', () => {
      const value = { username: 'spez' }
      const expected: FaviconEntry = {
        uri: 'https://www.reddit.com/user/spez/about.json',
        key: 'api',
        pointers: ['/data/icon_img', '/data/snoovatar_img'],
      }

      expect(reddit.favicons.getFaviconEntry('api', { values: value })).toEqual(expected)
    })

    it('should write a community icon without its query', () => {
      const value = 'https://styles.redditmedia.com/icon.png?v=1'
      const expected = 'https://styles.redditmedia.com/icon.png'

      expect(reddit.favicons.getMainFaviconUrl(value)).toBe(expected)
    })
  })
})
