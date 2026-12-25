import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { acast } from './acast.js'

const pageCases: Array<PageCase> = [
  ['https://shows.acast.com/my-show', 'show', { slug: 'my-show' }],
  ['https://play.acast.com/s/my-show', 'show', { slug: 'my-show' }],
  ['https://embed.acast.com/my-show', 'show', { slug: 'my-show' }],
  [
    'https://embed.acast.com/$/e6282aaf-1856-5081-9647-61ca6e74ad82/reimagining-urban-planning',
    'show',
    { slug: 'e6282aaf-1856-5081-9647-61ca6e74ad82' },
  ],
  [
    'https://player.acast.com/5cd07163ad694b18367aeb03/episodes/homebrew-6',
    'show',
    { slug: '5cd07163ad694b18367aeb03' },
  ],
  ['https://shows.acast.com/my-dad-wrote-a-porno', 'show', { slug: 'my-dad-wrote-a-porno' }],
  ['https://play.acast.com/s/my-dad-wrote-a-porno', 'show', { slug: 'my-dad-wrote-a-porno' }],
  ['https://embed.acast.com/my-dad-wrote-a-porno', 'show', { slug: 'my-dad-wrote-a-porno' }],
  [
    'https://shows.acast.com/my-dad-wrote-a-porno/some-episode',
    'show',
    { slug: 'my-dad-wrote-a-porno' },
  ],
  ['https://feeds.acast.com/public/shows/my-show', 'show', { slug: 'my-show' }],
  ['https://rss.acast.com/my-show', 'show', { slug: 'my-show' }],
]

const refusedPageValues: Array<string> = [
  'https://embed.acast.com/$',
  'https://shows.acast.com/',
  'https://example.com/my-show',
  'https://shows.acast.com',
  'https://acast.com/show',
  'https://example.com',
  'https://example.com/',
  'https://play.acast.com/s',
]

describe('acast', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(acast, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(acast.readUrl(value)).toBeUndefined()
  })
})
