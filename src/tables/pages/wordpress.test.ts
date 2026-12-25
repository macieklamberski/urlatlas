import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead, expectSchemeRead } from '../../platforms/cases.js'
import { wordpress } from './wordpress.js'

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
  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(wordpress, [value, expected], false)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(wordpress, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(wordpress.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(wordpress, [value, key, params], true)
    })
  })
})
