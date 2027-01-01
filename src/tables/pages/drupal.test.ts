import { describe, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { drupal } from './drupal.js'

const pageCases: Array<PageCase> = [
  ['https://example.com/', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/site/node/1', 'site', { scheme: 'https', host: 'example.com' }],
  ['http://example.com:8080/node/1', 'site', { scheme: 'http', host: 'example.com:8080' }],
  [
    'https://example.com/taxonomy/term/332',
    'topic',
    { termId: '332', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/en/taxonomy/term/17/all/feed',
    'topic',
    { termId: '17', scheme: 'https', host: 'example.com', base: ['en'] },
  ],
  ['https://example.com/blog/1', 'blog', { userId: '1', scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/blog/1/feed',
    'blog',
    { userId: '1', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/blog/hello-world', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/about/blog/2019', 'site', { scheme: 'https', host: 'example.com' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://example.com/blog/1/', 'blog', { userId: '1', scheme: 'https', host: 'example.com' }],
]

describe('drupal', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(drupal, [value, key, params], false, { isAnyHost: true })
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(drupal, [value, key, params], true, { isAnyHost: true })
    })
  })
})
