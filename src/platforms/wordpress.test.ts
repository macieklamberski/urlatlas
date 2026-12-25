import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedFormat, FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import {
  expectFeedHint,
  expectMainFeedUrl,
  expectMainUrl,
  expectRead,
  expectSchemeRead,
} from './cases.js'
import { wordpress } from './wordpress.js'

const feedSiteValues: Array<string> = [
  'https://example.com/feed/',
  'https://example.com/?feed=rss2',
  'https://example.com/comments/feed/atom/',
  'https://example.com/category/news/feed/',
  'https://example.com/tag/news/feed/rdf/',
  'https://example.com/2024/06/hello-world/feed/',
]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.wordpress.com/feed/', { key: 'wordpress:posts', format: 'rss' }],
  ['http://example.wordpress.com/feed/', { key: 'wordpress:posts', format: 'rss' }],
  ['https://example.wordpress.com/?feed=rss', { key: 'wordpress:posts', format: 'rss' }],
  ['https://example.wordpress.com/feed/rss2/', { key: 'wordpress:posts', format: 'rss' }],
  ['https://example.wordpress.com/?feed=rss2', { key: 'wordpress:posts', format: 'rss' }],
  ['https://example.wordpress.com/feed/rss/', { key: 'wordpress:posts', format: 'rss' }],
  ['https://example.wordpress.com/feed/atom/', { key: 'wordpress:posts', format: 'atom' }],
  ['https://example.wordpress.com/?feed=atom', { key: 'wordpress:posts', format: 'atom' }],
  ['https://example.wordpress.com/feed/rdf/', { key: 'wordpress:posts', format: 'rdf' }],
  ['https://example.wordpress.com/?feed=rdf', { key: 'wordpress:posts', format: 'rdf' }],
  ['https://example.edublogs.org/feed/', { key: 'wordpress:posts', format: 'rss' }],
  ['https://example.home.blog/feed/', { key: 'wordpress:posts', format: 'rss' }],
  ['https://example.food.blog/feed/', { key: 'wordpress:posts', format: 'rss' }],
  ['https://example.news.blog/feed/', { key: 'wordpress:posts', format: 'rss' }],
  ['https://example.school.blog/feed/', { key: 'wordpress:posts', format: 'rss' }],
  ['https://example.tech.blog/feed/', { key: 'wordpress:posts', format: 'rss' }],
  ['https://example.video.blog/feed/', { key: 'wordpress:posts', format: 'rss' }],
  ['https://example.hypotheses.org/feed/', { key: 'wordpress:posts', format: 'rss' }],
  ['http://example.unblog.fr/feed/', { key: 'wordpress:posts', format: 'rss' }],
  ['https://example.wpcomstaging.com/feed/', { key: 'wordpress:posts', format: 'rss' }],
  ['https://example.wordpress.com/comments/feed/', { key: 'wordpress:comments', format: 'rss' }],
  [
    'https://example.wordpress.com/comments/feed/rss2/',
    { key: 'wordpress:comments', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/?feed=comments-rss2',
    { key: 'wordpress:comments', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/comments/feed/rss/',
    { key: 'wordpress:comments', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/comments/feed/atom/',
    { key: 'wordpress:comments', format: 'atom' },
  ],
  [
    'https://example.wordpress.com/?feed=comments-atom',
    { key: 'wordpress:comments', format: 'atom' },
  ],
  [
    'https://example.wordpress.com/category/news/feed/',
    { key: 'wordpress:category', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/category/news/local/feed/',
    { key: 'wordpress:category', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/category/news/page/2/feed/',
    { key: 'wordpress:category', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/category/c%2B%2B/?feed=rss',
    { key: 'wordpress:category', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/category/news/feed/rss2/',
    { key: 'wordpress:category', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/category/news/?feed=rss2',
    { key: 'wordpress:category', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/category/news/feed/rss/',
    { key: 'wordpress:category', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/category/news/feed/atom/',
    { key: 'wordpress:category', format: 'atom' },
  ],
  [
    'https://example.wordpress.com/category/news/?feed=atom',
    { key: 'wordpress:category', format: 'atom' },
  ],
  [
    'https://example.wordpress.com/category/news/feed/rdf/',
    { key: 'wordpress:category', format: 'rdf' },
  ],
  [
    'https://example.wordpress.com/category/news/?feed=rdf',
    { key: 'wordpress:category', format: 'rdf' },
  ],
  ['https://example.wordpress.com/tag/news/feed/', { key: 'wordpress:tag', format: 'rss' }],
  ['https://example.wordpress.com/tag/news/?feed=rss', { key: 'wordpress:tag', format: 'rss' }],
  ['https://example.wordpress.com/tag/news/feed/rss2/', { key: 'wordpress:tag', format: 'rss' }],
  ['https://example.wordpress.com/tag/news/?feed=rss2', { key: 'wordpress:tag', format: 'rss' }],
  ['https://example.wordpress.com/tag/news/feed/rss/', { key: 'wordpress:tag', format: 'rss' }],
  ['https://example.wordpress.com/tag/news/feed/atom/', { key: 'wordpress:tag', format: 'atom' }],
  ['https://example.wordpress.com/tag/news/?feed=atom', { key: 'wordpress:tag', format: 'atom' }],
  ['https://example.wordpress.com/tag/news/feed/rdf/', { key: 'wordpress:tag', format: 'rdf' }],
  ['https://example.wordpress.com/tag/news/?feed=rdf', { key: 'wordpress:tag', format: 'rdf' }],
  ['https://example.edublogs.org/tag/embed/feed/', { key: 'wordpress:tag', format: 'rss' }],
  ['https://example.wordpress.com/author/alice/feed/', { key: 'wordpress:author', format: 'rss' }],
  [
    'https://example.wordpress.com/author/alice/?feed=rss',
    { key: 'wordpress:author', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/author/alice/feed/rss2/',
    { key: 'wordpress:author', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/author/alice/?feed=rss2',
    { key: 'wordpress:author', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/author/alice/feed/rss/',
    { key: 'wordpress:author', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/author/alice/feed/atom/',
    { key: 'wordpress:author', format: 'atom' },
  ],
  [
    'https://example.wordpress.com/author/alice/?feed=atom',
    { key: 'wordpress:author', format: 'atom' },
  ],
  [
    'https://example.wordpress.com/author/alice/feed/rdf/',
    { key: 'wordpress:author', format: 'rdf' },
  ],
  [
    'https://example.wordpress.com/author/alice/?feed=rdf',
    { key: 'wordpress:author', format: 'rdf' },
  ],
  ['https://example.wordpress.com/2024/feed/', { key: 'wordpress:date-archive', format: 'rss' }],
  ['https://example.wordpress.com/2024/06/feed/', { key: 'wordpress:date-archive', format: 'rss' }],
  [
    'https://example.wordpress.com/2024/06/15/feed/',
    { key: 'wordpress:date-archive', format: 'rss' },
  ],
  [
    'https://example.hypotheses.org/date/2024/06/feed/',
    { key: 'wordpress:date-archive', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/2024/06/page/2/feed/',
    { key: 'wordpress:date-archive', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/2024/06/?feed=rss',
    { key: 'wordpress:date-archive', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/2024/06/feed/rss2/',
    { key: 'wordpress:date-archive', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/2024/06/?feed=rss2',
    { key: 'wordpress:date-archive', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/2024/06/feed/rss/',
    { key: 'wordpress:date-archive', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/2024/06/feed/atom/',
    { key: 'wordpress:date-archive', format: 'atom' },
  ],
  [
    'https://example.wordpress.com/2024/06/?feed=atom',
    { key: 'wordpress:date-archive', format: 'atom' },
  ],
  [
    'https://example.wordpress.com/2024/06/feed/rdf/',
    { key: 'wordpress:date-archive', format: 'rdf' },
  ],
  [
    'https://example.wordpress.com/2024/06/?feed=rdf',
    { key: 'wordpress:date-archive', format: 'rdf' },
  ],
  [
    'https://example.edublogs.org/2024/06/hello-world/feed/',
    { key: 'wordpress:post-comments', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/2024/06/hello-world/?feed=rss',
    { key: 'wordpress:post-comments', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/2024/06/hello-world/feed/rss2/',
    { key: 'wordpress:post-comments', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/2024/06/hello-world/?feed=rss2',
    { key: 'wordpress:post-comments', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/2024/06/hello-world/feed/rss/',
    { key: 'wordpress:post-comments', format: 'rss' },
  ],
  [
    'https://example.wordpress.com/2024/06/hello-world/feed/atom/',
    { key: 'wordpress:post-comments', format: 'atom' },
  ],
  [
    'https://example.wordpress.com/2024/06/hello-world/?feed=atom',
    { key: 'wordpress:post-comments', format: 'atom' },
  ],
  ['https://example.wordpress.com/about/feed/', { key: 'wordpress:post-comments', format: 'rss' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://example.wordpress.com/feed', { key: 'wordpress:posts', format: 'rss' }],
  ['https://example.wordpress.com/Feed/', { key: 'wordpress:posts', format: 'rss' }],
  ['https://example.wordpress.com/?feed=RSS2', { key: 'wordpress:posts', format: 'rss' }],
  [
    'https://example.wordpress.com/Category/news/feed/',
    { key: 'wordpress:category', format: 'rss' },
  ],
  ['https://example.wordpress.com/Tag/news/feed/', { key: 'wordpress:tag', format: 'rss' }],
  ['https://example.wordpress.com/Author/bob/feed/', { key: 'wordpress:author', format: 'rss' }],
  ['https://example.hypotheses.org/tag/amp/feed', { key: 'wordpress:tag', format: 'rss' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.wordpress.com/?feed=rss', 'https://example.wordpress.com/feed/'],
  ['https://example.wordpress.com/feed/rss2/', 'https://example.wordpress.com/feed/'],
  ['https://example.wordpress.com/?feed=rss2', 'https://example.wordpress.com/feed/'],
  ['https://example.wordpress.com/?feed=atom', 'https://example.wordpress.com/feed/atom/'],
  ['https://example.wordpress.com/?feed=rdf', 'https://example.wordpress.com/feed/rdf/'],
  [
    'https://example.wordpress.com/comments/feed/rss2/',
    'https://example.wordpress.com/comments/feed/',
  ],
  [
    'https://example.wordpress.com/?feed=comments-rss2',
    'https://example.wordpress.com/comments/feed/',
  ],
  [
    'https://example.wordpress.com/?feed=comments-atom',
    'https://example.wordpress.com/comments/feed/atom/',
  ],
  [
    'https://example.wordpress.com/category/news/local/?feed=rss',
    'https://example.wordpress.com/category/news/local/feed/',
  ],
  [
    'https://example.wordpress.com/category/news/feed/rss2/',
    'https://example.wordpress.com/category/news/feed/',
  ],
  [
    'https://example.wordpress.com/category/c%2B%2B/?feed=rss2',
    'https://example.wordpress.com/category/c%2B%2B/feed/',
  ],
  [
    'https://example.wordpress.com/category/news/?feed=atom',
    'https://example.wordpress.com/category/news/feed/atom/',
  ],
  [
    'https://example.wordpress.com/category/news/?feed=rdf',
    'https://example.wordpress.com/category/news/feed/rdf/',
  ],
  [
    'https://example.wordpress.com/tag/news/?feed=rss',
    'https://example.wordpress.com/tag/news/feed/',
  ],
  [
    'https://example.wordpress.com/tag/news/feed/rss2/',
    'https://example.wordpress.com/tag/news/feed/',
  ],
  [
    'https://example.wordpress.com/tag/news/?feed=rss2',
    'https://example.wordpress.com/tag/news/feed/',
  ],
  [
    'https://example.wordpress.com/tag/news/?feed=atom',
    'https://example.wordpress.com/tag/news/feed/atom/',
  ],
  [
    'https://example.wordpress.com/tag/news/?feed=rdf',
    'https://example.wordpress.com/tag/news/feed/rdf/',
  ],
  [
    'https://example.wordpress.com/author/alice/?feed=rss',
    'https://example.wordpress.com/author/alice/feed/',
  ],
  [
    'https://example.wordpress.com/author/alice/feed/rss2/',
    'https://example.wordpress.com/author/alice/feed/',
  ],
  [
    'https://example.wordpress.com/author/alice/?feed=rss2',
    'https://example.wordpress.com/author/alice/feed/',
  ],
  [
    'https://example.wordpress.com/author/alice/?feed=atom',
    'https://example.wordpress.com/author/alice/feed/atom/',
  ],
  [
    'https://example.wordpress.com/author/alice/?feed=rdf',
    'https://example.wordpress.com/author/alice/feed/rdf/',
  ],
  [
    'https://example.wordpress.com/2024/06/?feed=rss',
    'https://example.wordpress.com/2024/06/feed/',
  ],
  [
    'https://example.wordpress.com/2024/06/feed/rss2/',
    'https://example.wordpress.com/2024/06/feed/',
  ],
  [
    'https://example.wordpress.com/2024/06/?feed=rss2',
    'https://example.wordpress.com/2024/06/feed/',
  ],
  [
    'https://example.wordpress.com/2024/06/?feed=atom',
    'https://example.wordpress.com/2024/06/feed/atom/',
  ],
  [
    'https://example.wordpress.com/2024/06/?feed=rdf',
    'https://example.wordpress.com/2024/06/feed/rdf/',
  ],
  [
    'https://example.wordpress.com/2024/06/hello-world/?feed=rss',
    'https://example.wordpress.com/2024/06/hello-world/feed/',
  ],
  [
    'https://example.wordpress.com/2024/06/hello-world/feed/rss2/',
    'https://example.wordpress.com/2024/06/hello-world/feed/',
  ],
  [
    'https://example.wordpress.com/2024/06/hello-world/?feed=rss2',
    'https://example.wordpress.com/2024/06/hello-world/feed/',
  ],
  [
    'https://example.wordpress.com/2024/06/hello-world/?feed=atom',
    'https://example.wordpress.com/2024/06/hello-world/feed/atom/',
  ],
]

// Fetched on wordpress.com and four more services on 2026-12-23: the path form answers 301 to the
// listing's own feed, and the query form serves the posts of that page.
const pagedFeedCases: Array<FeedMainUrlCase> = [
  ['https://example.wordpress.com/page/2/feed/', 'https://example.wordpress.com/feed/'],
  ['https://example.wordpress.com/page/2/feed/atom/', 'https://example.wordpress.com/feed/atom/'],
  ['https://example.wordpress.com/page/2/feed/rss/', 'https://example.wordpress.com/feed/'],
  [
    'https://example.wordpress.com/page/2/?feed=rss2',
    'https://example.wordpress.com/feed/?paged=2',
  ],
  [
    'https://example.wordpress.com/category/news/page/2/feed/',
    'https://example.wordpress.com/category/news/feed/',
  ],
  [
    'https://example.wordpress.com/category/news/page/2/feed/rss2/',
    'https://example.wordpress.com/category/news/feed/',
  ],
  [
    'https://example.wordpress.com/category/news/page/2/feed/rss/',
    'https://example.wordpress.com/category/news/feed/',
  ],
  [
    'https://example.wordpress.com/category/news/local/page/12/feed/atom/',
    'https://example.wordpress.com/category/news/local/feed/atom/',
  ],
  [
    'https://example.wordpress.com/tag/travel/page/3/feed/rdf/',
    'https://example.wordpress.com/tag/travel/feed/rdf/',
  ],
  [
    'https://example.wordpress.com/author/alice/page/2/feed/',
    'https://example.wordpress.com/author/alice/feed/',
  ],
  [
    'https://example.wordpress.com/2024/06/page/2/feed/',
    'https://example.wordpress.com/2024/06/feed/',
  ],
  [
    'https://example.hypotheses.org/category/news/page/2/feed/',
    'https://example.hypotheses.org/category/news/feed/',
  ],
  [
    'https://example.wordpress.com/category/news/page/2/?feed=rss2',
    'https://example.wordpress.com/category/news/feed/?paged=2',
  ],
  [
    'https://example.wordpress.com/tag/travel/page/3/?feed=atom',
    'https://example.wordpress.com/tag/travel/feed/atom/?paged=3',
  ],
  [
    'https://example.wordpress.com/2024/06/page/2/?feed=rss',
    'https://example.wordpress.com/2024/06/feed/?paged=2',
  ],
  [
    'https://example.wordpress.com/tag/travel/page/3/?feed=rdf',
    'https://example.wordpress.com/tag/travel/feed/rdf/?paged=3',
  ],
]

// The spellings of a later page's feed that carry `paged`, on a site of its own domain.
const pagedQueryCases: Array<FeedMainUrlCase> = [
  ['https://example.com/?feed=rss&paged=2', 'https://example.com/feed/?paged=2'],
  ['https://example.com/?feed=rss2&paged=2', 'https://example.com/feed/?paged=2'],
  ['https://example.com/?paged=2&feed=rss2', 'https://example.com/feed/?paged=2'],
  ['https://example.com/feed/rss/?paged=2', 'https://example.com/feed/?paged=2'],
  ['https://example.com/feed/rss2/?paged=2', 'https://example.com/feed/?paged=2'],
  ['https://example.com/feed/rss2?paged=2', 'https://example.com/feed/?paged=2'],
  ['https://example.com/?feed=atom&paged=2', 'https://example.com/feed/atom/?paged=2'],
  ['https://example.com/?feed=rdf&paged=2', 'https://example.com/feed/rdf/?paged=2'],
  [
    'https://example.com/category/news/?feed=rss2&paged=2',
    'https://example.com/category/news/feed/?paged=2',
  ],
  [
    'https://example.com/tag/travel/feed/rss2/?paged=2',
    'https://example.com/tag/travel/feed/?paged=2',
  ],
  [
    'https://example.com/author/alice/?feed=atom&paged=2',
    'https://example.com/author/alice/feed/atom/?paged=2',
  ],
  ['https://example.com/2024/06/feed/rss/?paged=2', 'https://example.com/2024/06/feed/?paged=2'],
]

// A member's feed carries a key that opens it.
const privateKeyCases: Array<FeedMainUrlCase> = [
  [
    'https://example.wordpress.com/feed/?wpmfeedkey=1;0123456789abcdef0123456789abcdef',
    'https://example.wordpress.com/feed/',
  ],
  [
    'https://example.wordpress.com/feed/?feedkey=0123456789abcdef',
    'https://example.wordpress.com/feed/',
  ],
  [
    'https://example.wordpress.com/feed/?WPMFEEDKEY=1;0123456789abcdef0123456789abcdef',
    'https://example.wordpress.com/feed/',
  ],
  [
    'https://example.wordpress.com/category/news/?feed=rss2&amp;wpmfeedkey=1;0123456789abcdef',
    'https://example.wordpress.com/category/news/feed/',
  ],
  [
    'https://example.wordpress.com/feed/rss2/?paged=2&wpmfeedkey=1%3B0123456789abcdef&cat=3,-4&s=a+b',
    'https://example.wordpress.com/feed/?paged=2&cat=3,-4&s=a+b',
  ],
]

// The parameters that pick what a public feed lists.
const publicQueryUrls: Array<string> = [
  'https://example.wordpress.com/feed/?cat=3,-4&tag=a+b&s=caf%C3%A9&post_type[]=event',
  'https://example.wordpress.com/feed/?author=2&withcomments=1&orderby=modified',
  'https://example.wordpress.com/companies/feed/?key=B',
  'https://example.wordpress.com/feed/?token=blue',
  'https://example.wordpress.com/feed/?=x&cat=3',
]

// A path the paged rows refuse keeps the read of the rows behind them.
const unpagedArchiveUrls: Array<string> = [
  'https://example.wordpress.com/category/page/2/feed/',
  'https://example.wordpress.com/category/news/page/two/feed/',
  'https://example.wordpress.com/topics/travel/page/2/feed/',
]

const feedRssPathCases: Array<FeedMainUrlCase> = [
  ['https://example.wordpress.com/feed/rss/', 'https://example.wordpress.com/feed/'],
  [
    'https://example.wordpress.com/comments/feed/rss/',
    'https://example.wordpress.com/comments/feed/',
  ],
  [
    'https://example.wordpress.com/category/news/feed/rss/',
    'https://example.wordpress.com/category/news/feed/',
  ],
  [
    'https://example.wordpress.com/tag/news/feed/rss/',
    'https://example.wordpress.com/tag/news/feed/',
  ],
  [
    'https://example.wordpress.com/author/alice/feed/rss/',
    'https://example.wordpress.com/author/alice/feed/',
  ],
  [
    'https://example.wordpress.com/2024/06/feed/rss/',
    'https://example.wordpress.com/2024/06/feed/',
  ],
  [
    'https://example.wordpress.com/2024/06/hello-world/feed/rss/',
    'https://example.wordpress.com/2024/06/hello-world/feed/',
  ],
]

const feedMainSpellings: Array<string> = [
  'https://example.wordpress.com/feed/',
  'https://example.wordpress.com/feed/atom/',
  'https://example.wordpress.com/feed/rdf/',
  'https://example.wordpress.com/comments/feed/',
  'https://example.wordpress.com/comments/feed/atom/',
  'https://example.wordpress.com/category/news/feed/',
  'https://example.wordpress.com/tag/news/feed/atom/',
  'https://example.wordpress.com/author/alice/feed/rdf/',
  'https://example.wordpress.com/2024/06/feed/',
  'https://example.wordpress.com/2024/06/hello-world/feed/',
]

const tenantFeedCases: Array<[string, Record<string, string>, FeedFormat, string]> = [
  ['posts', {}, 'rss', 'https://example.wordpress.com/feed/'],
  ['posts', {}, 'atom', 'https://example.wordpress.com/feed/atom/'],
  ['posts', {}, 'rdf', 'https://example.wordpress.com/feed/rdf/'],
  ['comments', {}, 'rss', 'https://example.wordpress.com/comments/feed/'],
  ['comments', {}, 'atom', 'https://example.wordpress.com/comments/feed/atom/'],
  [
    'category',
    { category: 'news/local' },
    'rss',
    'https://example.wordpress.com/category/news/local/feed/',
  ],
  ['tag', { tag: 'news' }, 'atom', 'https://example.wordpress.com/tag/news/feed/atom/'],
  ['author', { author: 'alice' }, 'rdf', 'https://example.wordpress.com/author/alice/feed/rdf/'],
  ['date-archive', { date: '2024/06' }, 'rss', 'https://example.wordpress.com/2024/06/feed/'],
  [
    'date-archive',
    { date: 'date/2024/06/15' },
    'atom',
    'https://example.wordpress.com/date/2024/06/15/feed/atom/',
  ],
  [
    'post-comments',
    { post: '2024/06/hello-world' },
    'rss',
    'https://example.wordpress.com/2024/06/hello-world/feed/',
  ],
  ['post-comments', { post: 'about' }, 'atom', 'https://example.wordpress.com/about/feed/atom/'],
]

const feedRefusedValueCases: Array<[string, Record<string, string>]> = [
  ['date-archive', { date: 'hello-world' }],
  ['date-archive', { date: '2024/6' }],
  ['post-comments', { post: 'search/news' }],
  ['post-comments', { post: 'about/feed' }],
  ['post-comments', { post: 'page/2' }],
  ['category', { category: 'news/feed' }],
  ['tag', { tag: 'news/feed' }],
  ['author', { author: 'alice/feed' }],
]

const archiveFeedCases: Array<[string, FeedFormat, string]> = [
  ['category', 'rss', 'https://example.com/category/news/feed/'],
  ['category', 'atom', 'https://example.com/category/news/feed/atom/'],
  ['category', 'rdf', 'https://example.com/category/news/feed/rdf/'],
  ['tag', 'rss', 'https://example.com/category/news/feed/'],
  ['tag', 'atom', 'https://example.com/category/news/feed/atom/'],
  ['tag', 'rdf', 'https://example.com/category/news/feed/rdf/'],
  ['author', 'rss', 'https://example.com/category/news/feed/'],
  ['author', 'atom', 'https://example.com/category/news/feed/atom/'],
  ['author', 'rdf', 'https://example.com/category/news/feed/rdf/'],
  ['date-archive', 'rss', 'https://example.com/category/news/feed/'],
  ['date-archive', 'atom', 'https://example.com/category/news/feed/atom/'],
  ['date-archive', 'rdf', 'https://example.com/category/news/feed/rdf/'],
  ['post-comments', 'rss', 'https://example.com/category/news/feed/'],
  ['post-comments', 'atom', 'https://example.com/category/news/feed/atom/'],
]

const feedSiteSpellingCases: Array<[string, FeedFormat, FeedSpellings]> = [
  [
    'posts',
    'rss',
    {
      uri: [
        'https://example.com/feed/',
        'https://example.com/?feed=rss',
        'https://example.com/feed/rss2/',
        'https://example.com/?feed=rss2',
        'https://example.com/feed/rss/',
      ],
      hint: { key: 'wordpress:posts', format: 'rss' },
    },
  ],
  [
    'posts',
    'atom',
    {
      uri: ['https://example.com/feed/atom/', 'https://example.com/?feed=atom'],
      hint: { key: 'wordpress:posts', format: 'atom' },
    },
  ],
  [
    'posts',
    'rdf',
    {
      uri: ['https://example.com/feed/rdf/', 'https://example.com/?feed=rdf'],
      hint: { key: 'wordpress:posts', format: 'rdf' },
    },
  ],
  [
    'comments',
    'rss',
    {
      uri: [
        'https://example.com/comments/feed/',
        'https://example.com/comments/feed/rss2/',
        'https://example.com/?feed=comments-rss2',
      ],
      hint: { key: 'wordpress:comments', format: 'rss' },
    },
  ],
  [
    'comments',
    'atom',
    {
      uri: ['https://example.com/comments/feed/atom/', 'https://example.com/?feed=comments-atom'],
      hint: { key: 'wordpress:comments', format: 'atom' },
    },
  ],
]

const feedPageSpellingCases: Array<[string, FeedFormat, FeedSpellings]> = [
  [
    'category',
    'rss',
    {
      uri: [
        'https://example.com/category/news/local/feed/',
        'https://example.com/category/news/local/?feed=rss',
        'https://example.com/category/news/local/feed/rss2/',
        'https://example.com/category/news/local/?feed=rss2',
        'https://example.com/category/news/local/feed/rss/',
      ],
      hint: { key: 'wordpress:category', format: 'rss' },
    },
  ],
  [
    'tag',
    'atom',
    {
      uri: [
        'https://example.com/category/news/local/feed/atom/',
        'https://example.com/category/news/local/?feed=atom',
      ],
      hint: { key: 'wordpress:tag', format: 'atom' },
    },
  ],
  [
    'author',
    'rdf',
    {
      uri: [
        'https://example.com/category/news/local/feed/rdf/',
        'https://example.com/category/news/local/?feed=rdf',
      ],
      hint: { key: 'wordpress:author', format: 'rdf' },
    },
  ],
  [
    'date-archive',
    'rss',
    {
      uri: [
        'https://example.com/category/news/local/feed/',
        'https://example.com/category/news/local/?feed=rss',
        'https://example.com/category/news/local/feed/rss2/',
        'https://example.com/category/news/local/?feed=rss2',
        'https://example.com/category/news/local/feed/rss/',
      ],
      hint: { key: 'wordpress:date-archive', format: 'rss' },
    },
  ],
  [
    'post-comments',
    'rss',
    {
      uri: [
        'https://example.com/category/news/local/feed/',
        'https://example.com/category/news/local/?feed=rss',
        'https://example.com/category/news/local/feed/rss2/',
        'https://example.com/category/news/local/?feed=rss2',
      ],
      hint: { key: 'wordpress:post-comments', format: 'rss' },
    },
  ],
  [
    'post-comments',
    'atom',
    {
      uri: [
        'https://example.com/category/news/local/feed/atom/',
        'https://example.com/category/news/local/?feed=atom',
      ],
      hint: { key: 'wordpress:post-comments', format: 'atom' },
    },
  ],
]

const pageCases: Array<PageCase> = [
  ['https://home.blog/feed/', 'platform-feed', {}],
  ['https://food.blog/feed/', 'platform-feed', {}],
  ['https://news.blog/feed/', 'platform-feed', {}],
  ['https://school.blog/feed/', 'platform-feed', {}],
  ['https://tech.blog/feed/', 'platform-feed', {}],
  ['https://video.blog/feed/', 'platform-feed', {}],
  [
    'https://dave.hypotheses.org/1009',
    'post',
    { post: ['1009'], scheme: 'https', host: 'dave.hypotheses.org' },
  ],
  [
    'https://dave.hypotheses.org/1009/comments',
    'post',
    { post: ['1009', 'comments'], scheme: 'https', host: 'dave.hypotheses.org' },
  ],
  ['https://example.home.blog/', 'site', { scheme: 'https', host: 'example.home.blog' }],
  ['https://example.food.blog/', 'site', { scheme: 'https', host: 'example.food.blog' }],
  ['https://example.news.blog/', 'site', { scheme: 'https', host: 'example.news.blog' }],
  ['https://example.school.blog/', 'site', { scheme: 'https', host: 'example.school.blog' }],
  ['https://example.tech.blog/', 'site', { scheme: 'https', host: 'example.tech.blog' }],
  ['https://example.video.blog/', 'site', { scheme: 'https', host: 'example.video.blog' }],
  [
    'https://example.wordpress.com/page/2/',
    'site',
    { scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/category/news/embed',
    'category',
    { category: ['news'], scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/tag/travel/page/3/',
    'tag',
    { tag: 'travel', scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/tag/embed/',
    'tag',
    { tag: 'embed', scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/author/alice/',
    'author',
    { author: 'alice', scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/wp-admin/',
    'site',
    { scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/wp-content/uploads/2024/05/photo.jpg',
    'site',
    { scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/wp-login.php',
    'site',
    { scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/search/news/',
    'site',
    { scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/a-post/feed/',
    'site',
    { scheme: 'https', host: 'example.wordpress.com' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.wordpress.com/Tag/javascript/',
    'tag',
    { tag: 'javascript', scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/Author/johndoe/',
    'author',
    { author: 'johndoe', scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'http://example.wordpress.com/2024/05/post/',
    'post',
    { post: ['2024', '05', 'post'], scheme: 'http', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/category/news/',
    'category',
    { category: ['news'], scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/category/news/amp/',
    'category',
    { category: ['news'], scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/category/news/local/',
    'category',
    { category: ['news', 'local'], scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/category/news/local/page/2/',
    'category',
    { category: ['news', 'local'], rest: ['2'], scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/category/news/page/2/feed/',
    'category',
    { category: ['news'], rest: ['2', 'feed'], scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/category/feed/',
    'category',
    { category: ['feed'], scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/Category/News/',
    'category',
    { category: ['News'], scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/2024/',
    'date-archive',
    { date: ['2024'], scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/2024/05/09/',
    'date-archive',
    { date: ['2024', '05', '09'], scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/date/2024/05/',
    'date-archive',
    { date: ['date', '2024', '05'], scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/2024/05/page/2/',
    'date-archive',
    { date: ['2024', '05'], page: '2', scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/a-post/',
    'post',
    { post: ['a-post'], scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/a-post/amp/',
    'post',
    { post: ['a-post'], scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/a-post/embed/',
    'post',
    { post: ['a-post'], scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/a-post/trackback/',
    'post',
    { post: ['a-post'], scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/a-post/comment-page-2/',
    'post',
    { post: ['a-post'], page: '2', scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/a-post/page/2/',
    'post',
    { post: ['a-post'], page: '2', scheme: 'https', host: 'example.wordpress.com' },
  ],
  [
    'https://example.wordpress.com/about/team/',
    'post',
    { post: ['about', 'team'], scheme: 'https', host: 'example.wordpress.com' },
  ],
]

// hypotheses.org answers both with an HTML page, not a redirect to its feed.
const hypothesesFeedRssValues: Array<string> = [
  'https://example.hypotheses.org/feed/rss/',
  'https://example.hypotheses.org/comments/feed/rss/',
]

const refusedPageValues: Array<string> = [
  'https://www.example.wordpress.com/',
  'https://home.blog/',
  'https://Home.blog/feed',
  'https://hypotheses.org/',
  'https://a.b.wordpress.com/',
  'https://example.com/',
  'example://example.wordpress.com/',
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://example.wordpress.com/category/news/amp/feed',
    'https://example.wordpress.com/category/news',
  ],
  [
    'https://example.wordpress.com/category/news/amp/page/2',
    'https://example.wordpress.com/category/news',
  ],
  [
    'https://example.wordpress.com/category/news/feed',
    'https://example.wordpress.com/category/news',
  ],
  [
    'https://example.wordpress.com/category/news/local/feed/atom',
    'https://example.wordpress.com/category/news/local',
  ],
  [
    'https://example.wordpress.com/category/news/page/2',
    'https://example.wordpress.com/category/news',
  ],
]

describe('wordpress', () => {
  describe('getFeedHint', () => {
    it.each(feedSiteValues)('should return undefined for %s, which names no platform', (value) => {
      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(wordpress, [value, expected], false)
    })

    it('should return the tag hint for the feed of the tag named feed', () => {
      const value = 'https://example.wordpress.com/tag/feed/feed/'
      const expected: FeedHint = { key: 'wordpress:tag', format: 'rss' }

      expect(wordpress.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the tag hint for the feed query of the tag named feed', () => {
      const value = 'https://example.wordpress.com/tag/feed/?feed=atom'
      const expected: FeedHint = { key: 'wordpress:tag', format: 'atom' }

      expect(wordpress.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the post comments hint for a post under a year that is no month', () => {
      const value = 'https://example.wordpress.com/2024/hello-world/feed/'
      const expected: FeedHint = { key: 'wordpress:post-comments', format: 'rss' }

      expect(wordpress.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the post comments hint for a path of three digits', () => {
      const value = 'https://example.wordpress.com/123/feed/'
      const expected: FeedHint = { key: 'wordpress:post-comments', format: 'rss' }

      expect(wordpress.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the post comments hint for the post whose slug is comments', () => {
      const value = 'https://example.wordpress.com/2024/06/15/comments/feed/'
      const expected: FeedHint = { key: 'wordpress:post-comments', format: 'rss' }

      expect(wordpress.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the post comments hint for a slug starting with wp-', () => {
      const value = 'https://example.wordpress.com/wp-tips-for-beginners/feed/'
      const expected: FeedHint = { key: 'wordpress:post-comments', format: 'rss' }

      expect(wordpress.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the posts hint for a feed with a parameter no row names', () => {
      const value = 'https://example.wordpress.com/feed/?utm_source=newsletter'
      const expected: FeedHint = { key: 'wordpress:posts', format: 'rss' }

      expect(wordpress.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the post comments hint for a hypotheses.org post id of four digits', () => {
      const value = 'https://example.hypotheses.org/1009/feed/'
      const expected: FeedHint = { key: 'wordpress:post-comments', format: 'rss' }

      expect(wordpress.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the post comments hint for the Atom feed of a hypotheses.org post id', () => {
      const value = 'https://example.hypotheses.org/1009/feed/atom/'
      const expected: FeedHint = { key: 'wordpress:post-comments', format: 'atom' }

      expect(wordpress.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the post comments hint for the feed query of a hypotheses.org post id', () => {
      const value = 'https://example.hypotheses.org/1009/?feed=rss2'
      const expected: FeedHint = { key: 'wordpress:post-comments', format: 'rss' }

      expect(wordpress.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for the RDF feed of a hypotheses.org post id of four digits', () => {
      const value = 'https://example.hypotheses.org/1009/feed/rdf/'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the date archive hint for a year and a month on hypotheses.org', () => {
      const value = 'https://example.hypotheses.org/2024/06/feed/'
      const expected: FeedHint = { key: 'wordpress:date-archive', format: 'rss' }

      expect(wordpress.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the date archive hint for a year under /date/ on hypotheses.org', () => {
      const value = 'https://example.hypotheses.org/date/2024/feed/'
      const expected: FeedHint = { key: 'wordpress:date-archive', format: 'rss' }

      expect(wordpress.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for the home page', () => {
      const value = 'https://example.wordpress.com/'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://example.wordpress.com/2024/06/hello-world/'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category page', () => {
      const value = 'https://example.wordpress.com/category/news/'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a plugin feed under the feed path', () => {
      const value = 'https://example.wordpress.com/feed/podcast/'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query value no row lists', () => {
      const value = 'https://example.wordpress.com/?feed=podcast'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the RDF form of a post comments feed', () => {
      const value = 'https://example.wordpress.com/2024/06/hello-world/feed/rdf/'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the RDF query of a post comments feed', () => {
      const value = 'https://example.wordpress.com/2024/06/hello-world/?feed=rdf'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the RDF form of the site comments feed', () => {
      const value = 'https://example.wordpress.com/comments/feed/rdf/'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the site comments query on a post', () => {
      const value = 'https://example.wordpress.com/2024/06/hello-world/?feed=comments-rss2'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on a script', () => {
      const value = 'https://example.wordpress.com/wp-login.php?feed=rss'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed of a search', () => {
      const value = 'https://example.wordpress.com/search/news/feed/'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path under the feed path', () => {
      const value = 'https://example.wordpress.com/feed/feed/'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path with a feed query of another format', () => {
      const value = 'https://example.wordpress.com/feed/?feed=atom'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category feed path with a feed query', () => {
      const value = 'https://example.wordpress.com/category/news/feed/?feed=atom'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.wordpress.com/feed/'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://wordpress.com/feed/'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.wordpress.com/feed/'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host of a blog', () => {
      const value = 'https://www.example.wordpress.com/feed/'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it.each(hypothesesFeedRssValues)('should return undefined for %s', (value) => {
      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a WP Engine domain', () => {
      const value = 'https://example.wpengine.com/feed/'

      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(wordpress, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/'
      const feedUrl = wordpress.feeds.getFeedUrl('posts', {
        values: value,
        format: 'rss',
        variant: 'site',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should build the Atom posts feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/atom/'
      const feedUrl = wordpress.feeds.getFeedUrl('posts', {
        values: value,
        format: 'atom',
        variant: 'site',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should build the RDF posts feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/rdf/'
      const feedUrl = wordpress.feeds.getFeedUrl('posts', {
        values: value,
        format: 'rdf',
        variant: 'site',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should build the posts feed under a base with a site path', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['blog'],
      }
      const expected = 'http://example.org/blog/feed/atom/'
      const feedUrl = wordpress.feeds.getFeedUrl('posts', {
        values: value,
        format: 'atom',
        variant: 'site',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should build the RSS comments feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/comments/feed/'
      const feedUrl = wordpress.feeds.getFeedUrl('comments', {
        values: value,
        format: 'rss',
        variant: 'site',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should build the Atom comments feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/comments/feed/atom/'
      const feedUrl = wordpress.feeds.getFeedUrl('comments', {
        values: value,
        format: 'atom',
        variant: 'site',
      })

      expect(feedUrl).toBe(expected)
    })

    it.each(archiveFeedCases)(
      'should build the %s feed of a page as %s',
      (key, format, expected) => {
        const value = {
          scheme: 'https',
          host: 'example.com',
          path: '/category/news',
        }

        expect(wordpress.feeds.getFeedUrl(key, { values: value, format, variant: 'site' })).toBe(
          expected,
        )
      },
    )

    it('should build the feed of a nested category path without its leading slash', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        path: 'category/news/local',
      }
      const expected = 'https://example.com/category/news/local/feed/'
      const feedUrl = wordpress.feeds.getFeedUrl('category', {
        values: value,
        format: 'rss',
        variant: 'site',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should keep a percent-encoded category path as written', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        path: '/category/caf%C3%A9',
      }
      const expected = 'https://example.com/category/caf%C3%A9/feed/atom/'
      const feedUrl = wordpress.feeds.getFeedUrl('category', {
        values: value,
        format: 'atom',
        variant: 'site',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should encode a category path with spaces and non-ASCII letters', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        path: '/category/café au lait',
      }
      const expected = 'https://example.com/category/caf%C3%A9%20au%20lait/feed/atom/'
      const feedUrl = wordpress.feeds.getFeedUrl('category', {
        values: value,
        format: 'atom',
        variant: 'site',
      })

      expect(feedUrl).toBe(expected)
    })

    it.each(tenantFeedCases)(
      'should build the %s feed of a tenant from %o as %s',
      (key, params, format, expected) => {
        const value = 'https://example.wordpress.com/about/'
        const pageFeeds = wordpress.feeds.forSite(value)

        expect(pageFeeds?.getFeedUrl(key, { values: params, format })).toBe(expected)
      },
    )

    it('should return undefined for the date archive of a year on hypotheses.org', () => {
      const value = 'https://example.hypotheses.org/about/'
      const params = { date: '2024' }
      const pageFeeds = wordpress.feeds.forSite(value)
      const feedUrl = pageFeeds?.getFeedUrl('date-archive', { values: params, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should build the date archive of a year under /date/ on hypotheses.org', () => {
      const value = 'https://example.hypotheses.org/about/'
      const params = { date: 'date/2024' }
      const expected = 'https://example.hypotheses.org/date/2024/feed/'
      const pageFeeds = wordpress.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('date-archive', { values: params, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the post comments feed of a hypotheses.org post id of four digits', () => {
      const value = 'https://example.hypotheses.org/about/'
      const params = { post: '1009' }
      const expected = 'https://example.hypotheses.org/1009/feed/'
      const pageFeeds = wordpress.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('post-comments', { values: params, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should keep the http scheme of a tenant page', () => {
      const value = 'http://example.unblog.fr/2010/11/14/hello-world/'
      const params = { tag: 'news' }
      const expected = 'http://example.unblog.fr/tag/news/feed/'
      const pageFeeds = wordpress.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params, format: 'rss' })).toBe(expected)
    })

    it.each(feedRefusedValueCases)(
      'should return undefined for the %s feed of a tenant from the refused %o',
      (key, params) => {
        const value = 'https://example.wordpress.com/about/'
        const pageFeeds = wordpress.feeds.forSite(value)

        expect(pageFeeds?.getFeedUrl(key, { values: params, format: 'rss' })).toBeUndefined()
      },
    )

    it('should build the category feed of the category named feed', () => {
      const value = 'https://example.wordpress.com/about/'
      const params = { category: 'feed' }
      const expected = 'https://example.wordpress.com/category/feed/feed/'
      const pageFeeds = wordpress.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the category feed of a tenant page from a root and a path', () => {
      const value = 'https://example.wordpress.com/about/'
      const params = {
        scheme: 'https',
        host: 'example.wordpress.com',
        path: '/category/news',
      }
      const expected = 'https://example.wordpress.com/category/news/feed/'
      const pageFeeds = wordpress.feeds.forSite(value)
      const feedUrl = pageFeeds?.getFeedUrl('category', {
        values: params,
        format: 'rss',
        variant: 'site',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed of a later archive page from the values its URL gives', () => {
      const value = 'https://example.wordpress.com/category/news/page/2/?feed=rss2'
      const expected = 'https://example.wordpress.com/category/news/feed/?paged=2'
      const values = wordpress.feeds.readUrl(value)?.values

      expect(wordpress.feeds.getFeedUrl('category', { values, format: 'rss' })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom feed of a tag with its hint and format', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        path: '/tag/news',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/tag/news/feed/atom/',
        hint: {
          key: 'wordpress:tag',
          format: 'atom',
        },
      }
      const entry = wordpress.feeds.getFeedEntry('tag', {
        values: value,
        format: 'atom',
        variant: 'site',
      })

      expect(entry).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it.each(feedSiteSpellingCases)(
      'should return every spelling of the site %s feed as %s',
      (key, format, expected) => {
        const value = {
          scheme: 'https',
          host: 'example.com',
        }
        const spellings = wordpress.feeds.getFeedSpellings(key, {
          values: value,
          format,
          variant: 'site',
        })

        expect(spellings).toEqual(expected)
      },
    )

    it.each(feedPageSpellingCases)(
      'should return every spelling of the %s feed of a page as %s',
      (key, format, expected) => {
        const value = {
          scheme: 'https',
          host: 'example.com',
          path: '/category/news/local',
        }
        const spellings = wordpress.feeds.getFeedSpellings(key, {
          values: value,
          format,
          variant: 'site',
        })

        expect(spellings).toEqual(expected)
      },
    )

    it('should return the comments feed of a hypotheses.org post from its page values', () => {
      const value = 'https://dave.hypotheses.org/1009'
      const expected: FeedSpellings = {
        uri: [
          'https://dave.hypotheses.org/1009/feed/',
          'https://dave.hypotheses.org/1009/?feed=rss',
          'https://dave.hypotheses.org/1009/feed/rss2/',
          'https://dave.hypotheses.org/1009/?feed=rss2',
        ],
        hint: {
          key: 'wordpress:post-comments',
          format: 'rss',
        },
      }
      const page = wordpress.pages.readUrl(value)
      const spellings = wordpress.feeds.getFeedSpellings('post-comments', {
        values: page?.values,
        format: 'rss',
      })

      expect(spellings).toEqual(expected)
    })

    it('should keep the http scheme of a root in every spelling', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
      }
      const expected: FeedSpellings = {
        uri: ['http://example.org/feed/atom/', 'http://example.org/?feed=atom'],
        hint: {
          key: 'wordpress:posts',
          format: 'atom',
        },
      }
      const spellings = wordpress.feeds.getFeedSpellings('posts', {
        values: value,
        format: 'atom',
        variant: 'site',
      })

      expect(spellings).toEqual(expected)
    })

    it('should list no spelling behind the page number of a date archive page', () => {
      const value = 'https://example.wordpress.com/2024/05/page/2/'
      const values = wordpress.pages.readUrl(value)?.values
      const expected: FeedSpellings = {
        uri: [
          'https://example.wordpress.com/2024/05/feed/atom/',
          'https://example.wordpress.com/2024/05/?feed=atom',
        ],
        hint: { key: 'wordpress:date-archive', format: 'atom' },
      }

      expect(wordpress.feeds.getFeedSpellings('date-archive', { values, format: 'atom' })).toEqual(
        expected,
      )
    })

    it('should list every spelling of an archive feed on a tenant', () => {
      const values = {
        host: 'example.wordpress.com',
        category: ['news'],
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.wordpress.com/category/news/feed/',
          'https://example.wordpress.com/category/news/?feed=rss',
          'https://example.wordpress.com/category/news/feed/rss2/',
          'https://example.wordpress.com/category/news/?feed=rss2',
          'https://example.wordpress.com/category/news/feed/rss/',
        ],
        hint: { key: 'wordpress:category', format: 'rss' },
      }

      expect(wordpress.feeds.getFeedSpellings('category', { values, format: 'rss' })).toEqual(
        expected,
      )
    })
  })

  describe('forSite', () => {
    it('should build the posts feed at the origin of a page', () => {
      const value = 'https://example.wordpress.com/2024/06/hello-world/'
      const expected = 'https://example.wordpress.com/feed/atom/'
      const pageFeeds = wordpress.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'atom' })).toBe(expected)
    })

    it('should build the category feed under a base passed for a page', () => {
      const value = 'https://example.com/blog/2024/'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
        path: '/category/news',
      }
      const expected = 'https://example.com/blog/category/news/feed/'
      const pageFeeds = wordpress.feeds.forSite(value)
      const feedUrl = pageFeeds?.getFeedUrl('category', {
        values: params,
        format: 'rss',
        variant: 'site',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should build no /feed/rss/ spelling of the posts feed on hypotheses.org', () => {
      const value = 'https://example.hypotheses.org/1009/'
      const expected: FeedSpellings = {
        uri: [
          'https://example.hypotheses.org/feed/',
          'https://example.hypotheses.org/?feed=rss',
          'https://example.hypotheses.org/feed/rss2/',
          'https://example.hypotheses.org/?feed=rss2',
        ],
        hint: {
          key: 'wordpress:posts',
          format: 'rss',
        },
      }
      const pageFeeds = wordpress.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { format: 'rss' })).toEqual(expected)
    })

    it('should build no /comments/feed/rss/ spelling of the comments feed on hypotheses.org', () => {
      const value = 'https://example.hypotheses.org/1009/'
      const expected: FeedSpellings = {
        uri: [
          'https://example.hypotheses.org/comments/feed/',
          'https://example.hypotheses.org/comments/feed/rss2/',
          'https://example.hypotheses.org/?feed=comments-rss2',
        ],
        hint: {
          key: 'wordpress:comments',
          format: 'rss',
        },
      }
      const pageFeeds = wordpress.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('comments', { format: 'rss' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(wordpress, [value, expected], false)
    })

    it.each(feedRssPathCases)(
      'should rewrite the /feed/rss/ spelling %s to %s',
      (value, expected) => {
        expectMainFeedUrl(wordpress, [value, expected], false)
      },
    )

    it.each(pagedFeedCases)(
      'should rewrite the feed of a later page %s to %s',
      (value, expected) => {
        expectMainFeedUrl(wordpress, [value, expected], false)
      },
    )

    it('should rewrite an archive feed on a site of its own domain', () => {
      const value = 'https://example.com/category/news/feed/rss2/'
      const expected = 'https://example.com/category/news/feed/'

      expect(wordpress.feeds.getMainFeedUrl(value, { isAnyHost: true })).toBe(expected)
    })

    it.each(pagedQueryCases)('should rewrite the paged feed %s to %s', (value, expected) => {
      expect(wordpress.feeds.getMainFeedUrl(value, { isAnyHost: true })).toBe(expected)
    })

    it.each(privateKeyCases)('should drop the private key of %s', (value, expected) => {
      expect(wordpress.feeds.getMainFeedUrl(value)).toBe(expected)
    })

    it('should drop the private key of a feed on any host', () => {
      const value = 'https://example.com/feed/?wpmfeedkey=1;0123456789abcdef0123456789abcdef'
      const expected = 'https://example.com/feed/'

      expect(wordpress.feeds.getMainFeedUrl(value, { isAnyHost: true })).toBe(expected)
    })

    it.each(publicQueryUrls)('should keep the parameters of %s', (value) => {
      expect(wordpress.feeds.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a page segment that is no number in the path of a query feed', () => {
      const value = 'https://example.wordpress.com/category/news/page/two/?feed=rss2'
      const expected = 'https://example.wordpress.com/category/news/page/two/feed/'

      expect(wordpress.feeds.getMainFeedUrl(value)).toBe(expected)
    })

    it('should read no feed on hypotheses.org for a paged /feed/rss/ path', () => {
      const value = 'https://example.hypotheses.org/category/news/feed/rss/?paged=2'

      expect(wordpress.feeds.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(unpagedArchiveUrls)('should keep %s, no later page of an archive', (value) => {
      expectMainFeedUrl(wordpress, [value, value], false)
    })

    it.each(feedMainSpellings)('should keep the main spelling %s', (value) => {
      expectMainFeedUrl(wordpress, [value, value], false)
    })

    it('should keep the http scheme of a tenant', () => {
      const value = 'http://example.unblog.fr/?feed=rss2'
      const expected = 'http://example.unblog.fr/feed/'

      expect(getMainFeedUrl(value, [wordpress])).toBe(expected)
    })

    it('should keep a parameter no row names', () => {
      const value = 'https://example.wordpress.com/?feed=rss2&utm_source=newsletter'
      const expected = 'https://example.wordpress.com/feed/?utm_source=newsletter'

      expect(getMainFeedUrl(value, [wordpress])).toBe(expected)
    })

    it('should write an alias without its trailing slash as its main URL', () => {
      const value = 'https://example.wordpress.com/feed/rss2'
      const expected = 'https://example.wordpress.com/feed/'

      expect(getMainFeedUrl(value, [wordpress])).toBe(expected)
    })

    it('should rewrite an archive feed with its route word in another letter case', () => {
      const value = 'https://example.wordpress.com/Category/news/feed/'
      const expected = 'https://example.wordpress.com/category/news/feed/'

      expect(getMainFeedUrl(value, [wordpress])).toBe(expected)
    })

    it('should return undefined for an alias spelling on a site of its own domain', () => {
      const value = 'https://example.com/?feed=rss2'

      expect(getMainFeedUrl(value, [wordpress])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expectMainUrl(wordpress.pages, [value, expected], false)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(wordpress.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(wordpress.pages.readUrl(value)).toBeUndefined()
    })

    it('should build the feed of the nested category a later page names', () => {
      const value = 'https://example.wordpress.com/category/news/local/page/2/'
      const page = wordpress.pages.readUrl(value)
      const expected = 'https://example.wordpress.com/category/news/local/feed/'
      const feedUrl = wordpress.feeds.getFeedUrl('category', {
        values: page?.values ?? {},
        format: 'rss',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should build the comments feed of the post an AMP page names', () => {
      const value = 'https://example.wordpress.com/2024/05/a-post/amp/'
      const page = wordpress.pages.readUrl(value)
      const expected = 'https://example.wordpress.com/2024/05/a-post/feed/'
      const feedUrl = wordpress.feeds.getFeedUrl('post-comments', {
        values: page?.values ?? {},
        format: 'rss',
      })

      expect(feedUrl).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(wordpress.pages, [value, key, params], true)
      })
    })
  })
})
