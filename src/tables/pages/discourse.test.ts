import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { discourse } from './discourse.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.discourse.group/t/hello-world/123',
    'topic',
    { slug: 'hello-world', topicId: '123', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/t/hello-world/123/4',
    'topic',
    { slug: 'hello-world', topicId: '123', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/t/hello-world/123.json',
    'topic',
    {
      slug: 'hello-world',
      topicId: '123',
      format: 'json',
      scheme: 'https',
      host: 'example.discourse.group',
    },
  ],
  [
    'https://example.discourse.group/t/hello-world/last',
    'latest',
    { scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/u/alice/activity',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/c/support',
    'category',
    { category: ['support'], scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/c/support/6/none',
    'category',
    { category: ['support', '6'], scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/c/support/6/all/l/latest',
    'category',
    {
      category: ['support', '6'],
      filter: 'latest',
      scheme: 'https',
      host: 'example.discourse.group',
    },
  ],
  [
    'https://example.discourse.group/c/support/6/l/top',
    'category',
    { category: ['support', '6'], filter: 'top', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/tag/news',
    'tag',
    { slug: 'news', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/tag/news/11',
    'tag',
    { slug: 'news', id: '11', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/tag/node.js',
    'tag',
    { slug: 'node.js', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/tag/node.js.rss',
    'tag',
    { slug: 'node.js', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/tag/news.html',
    'tag',
    { slug: 'news', format: 'html', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/tag/news.md',
    'tag',
    { slug: 'news', format: 'md', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/tag/news.json',
    'tag',
    { slug: 'news', format: 'json', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/tag/news/11.json',
    'tag',
    { slug: 'news', id: '11', format: 'json', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/tag/news/l/latest',
    'tag',
    { slug: 'news', filter: 'latest', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/tag/news/11/l/top',
    'tag',
    { slug: 'news', id: '11', filter: 'top', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/top',
    'top',
    { scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/top/weekly',
    'top',
    { period: 'weekly', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/top?period=yearly',
    'top',
    { period: 'yearly', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/top?period=hourly',
    'top',
    { scheme: 'https', host: 'example.discourse.group', period: 'hourly' },
  ],
  [
    'https://example.discourse.group/top/hourly',
    'top',
    { scheme: 'https', host: 'example.discourse.group', period: 'hourly' },
  ],
  [
    'https://example.discourse.group/',
    'latest',
    { scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.trydiscourse.com/latest',
    'latest',
    { scheme: 'https', host: 'example.trydiscourse.com' },
  ],
  [
    'https://example.discourse.group/tag/news%2Fweekly',
    'tag',
    { slug: 'news/weekly', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/top/daily?period=weekly',
    'top',
    { period: 'daily', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/about',
    'latest',
    { scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/c/support.rss',
    'category',
    { category: ['support'], scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/c/support/plugins/12.rss',
    'category',
    { category: ['support', 'plugins', '12'], scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/top.rss',
    'top',
    { scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/top.rss?period=weekly',
    'top',
    { period: 'weekly', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/u/alice/activity.rss',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/latest.rss',
    'latest',
    { scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/posts.rss',
    'latest',
    { scheme: 'https', host: 'example.discourse.group' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.discourse.group/c/contribute/feature/2/',
    'category',
    { category: ['contribute', 'feature', '2'], scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/top/Monthly/',
    'top',
    { period: 'monthly', scheme: 'https', host: 'example.discourse.group' },
  ],
  [
    'https://example.discourse.group/top?period=Weekly',
    'top',
    { period: 'weekly', scheme: 'https', host: 'example.discourse.group' },
  ],
]

const basePageCases: Array<PageCase> = [
  [
    'https://example.org/forum/t/hello-world/123',
    'topic',
    { slug: 'hello-world', topicId: '123', scheme: 'https', host: 'example.org', base: ['forum'] },
  ],
  [
    'https://example.org/forum/u/alice',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.org', base: ['forum'] },
  ],
  [
    'https://example.org/forum/c/support/6',
    'category',
    { category: ['support', '6'], scheme: 'https', host: 'example.org', base: ['forum'] },
  ],
  [
    'http://example.org/forum/top/daily',
    'top',
    { period: 'daily', scheme: 'http', host: 'example.org', base: ['forum'] },
  ],
  [
    'https://example.org/forum/',
    'latest',
    { scheme: 'https', host: 'example.org', base: ['forum'] },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://example.discourse.group/t/hello-world/123.rss',
    'https://example.discourse.group/t/hello-world/123',
  ],
  [
    'https://example.discourse.group/tag/news/11.rss',
    'https://example.discourse.group/tag/news/11',
  ],
  ['https://example.discourse.group/tag/news.rss', 'https://example.discourse.group/tag/news'],
  [
    'https://example.discourse.group/c/staff/1.rss?api_key=abc123&api_username=alice',
    'https://example.discourse.group/c/staff/1',
  ],
  [
    'https://example.discourse.group/top.rss?period=weekly&user_api_key=abc123',
    'https://example.discourse.group/top?period=weekly',
  ],
]

describe('discourse', () => {
  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(discourse, [value, expected], false)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(discourse, [value, key, params], false)
  })

  it.each(basePageCases)(
    'should read %s as the %s page under the base its markup names',
    (value, key, params) => {
      expectRead(discourse, [value, key, params], false, {
        isAnyHost: true,
        base: ['forum'],
      })
    },
  )

  it('should return undefined for a page on a custom domain without any host', () => {
    const value = 'https://forum.example.org/t/hello-world/123'

    expect(discourse.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.discourse.group/T/hello-world/123'
    const page = discourse.readUrl(value)

    expect(page?.key).toBe('topic')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(discourse, [value, key, params], true)
    })
  })
})
