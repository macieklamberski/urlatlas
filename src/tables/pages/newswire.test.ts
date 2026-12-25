import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { newswire } from './newswire.js'

const pageCases: Array<PageCase> = [
  [
    'https://acme.newswire.com/',
    'newsroom',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/news/acme-opens-a-new-office-12345678',
    'newsroom',
    {
      newsroom: 'acme',
      domain: 'newswire.com',
      scheme: 'https',
    },
  ],
  [
    'https://acme.newswire.com/browse/beat/business-marketing',
    'beat',
    { newsroom: 'acme', domain: 'newswire.com', beat: 'business-marketing', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/beat/business-marketing/extra',
    'newsroom',
    {
      newsroom: 'acme',
      domain: 'newswire.com',
      scheme: 'https',
    },
  ],
  [
    'https://acme.newswire.com/browse/pr',
    'pr',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/news',
    'news',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/social/twitter',
    'newsroom',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/podcasts',
    'newsroom',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/tag/marketing',
    'newsroom',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://mediaroom.newswire.com/',
    'newsroom',
    { newsroom: 'mediaroom', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/image',
    'image',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/video',
    'video',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/audio',
    'audio',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/event',
    'event',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/social',
    'social',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'http://acme.newswire.com/browse/pr',
    'pr',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'http' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://acme.newswire.com/browse/social/',
    'social',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/PR',
    'pr',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.acme.newswire.com/',
  'https://www.newswire.com/',
  'https://newswire.com/',
  'https://example.com/',
]

describe('newswire', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://acme.newswire.com/Browse/Beat/business-marketing'
    const expected = 'beat'
    const page = newswire.readUrl(value)

    expect(page?.key).toBe(expected)
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(newswire, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(newswire.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(newswire, [value, key, params], true)
    })
  })
})
