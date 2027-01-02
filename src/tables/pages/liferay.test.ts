import { describe, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { liferay } from './liferay.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/web/news/-/asset_publisher/7VRo/content/spring-market/38039',
    'asset-publisher',
    {
      page: ['web', 'news'],
      instanceId: '7VRo',
      article: ['content', 'spring-market', '38039'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/news/-/blogs/spring-market/maximized',
    'blogs',
    {
      page: ['news'],
      post: ['spring-market', 'maximized'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/web/news/-/asset_publisher/g0dC',
    'asset-publisher',
    { page: ['web', 'news'], instanceId: 'g0dC', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/web/news/-/asset_publisher/g0dC/rss',
    'asset-publisher',
    { page: ['web', 'news'], instanceId: 'g0dC', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/web/news/-/asset_publisher/g0dC/rss;jsessionid=0A1B2C',
    'asset-publisher',
    {
      page: ['web', 'news'],
      instanceId: 'g0dC',
      sessionId: '0A1B2C',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/web/news/-/asset_publisher/g0dC/content/spring-market',
    'asset-publisher',
    {
      page: ['web', 'news'],
      instanceId: 'g0dC',
      article: ['content', 'spring-market'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/news/-/blogs',
    'blogs',
    { page: ['news'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/news/-/blogs/rss',
    'blogs',
    { page: ['news'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/news/-/blogs/rss;jsessionid=0A1B2C',
    'blogs',
    { page: ['news'], sessionId: '0A1B2C', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/news/-/blogs/spring-market',
    'blogs',
    { page: ['news'], post: ['spring-market'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/web/news',
    'page',
    { page: ['web', 'news'], scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/web/news/',
    'page',
    { page: ['web', 'news'], scheme: 'https', host: 'example.com' },
  ],
]

describe('liferay', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(liferay, [value, key, params], false, { isAnyHost: true })
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(liferay, [value, key, params], true, { isAnyHost: true })
    })
  })
})
