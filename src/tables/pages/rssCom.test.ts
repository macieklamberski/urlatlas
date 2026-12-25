import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { rssCom } from './rssCom.js'

const pageCases: Array<PageCase> = [
  ['https://rss.com/podcasts/podcasting101', 'podcast', { show: 'podcasting101' }],
  ['https://rss.com/es/podcasts/podcasting101', 'podcast', { locale: 'es', show: 'podcasting101' }],
  [
    'https://rss.com/fil/podcasts/podcasting101',
    'podcast',
    { locale: 'fil', show: 'podcasting101' },
  ],
  [
    'https://rss.com/podcasts/podcasting101/episodes/some-episode',
    'podcast',
    { show: 'podcasting101' },
  ],
  ['https://rss.com/it/podcasts/podcasting101', 'podcast', { locale: 'it', show: 'podcasting101' }],
  ['https://media.rss.com/podcasting101/feed.xml', 'podcast', { show: 'podcasting101' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.rss.com/podcasts/some-show', 'podcast', { show: 'some-show' }],
  ['https://rss.com/Podcasts/podcasting101', 'podcast', { show: 'podcasting101' }],
]

const refusedPageValues: Array<string> = [
  'https://rss.com/xx/podcasts/podcasting101',
  'https://rss.com/',
  'https://example.com/podcasts/podcasting101',
  'https://rss.com',
  'https://example.com',
  'https://rss.com/about',
]

describe('rssCom', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(rssCom, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(rssCom.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://rss.com/Podcasts/podcasting101'
    const page = rssCom.readUrl(value)

    expect(page?.key).toBe('podcast')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(rssCom, [value, key, params], true)
    })
  })
})
