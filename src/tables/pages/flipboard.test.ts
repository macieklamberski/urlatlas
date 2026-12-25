import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { flipboard } from './flipboard.js'

const pageCases: Array<PageCase> = [
  ['https://flipboard.com/@example', 'profile', { username: 'example' }],
  ['https://flipboard.com/@ExampleNews', 'profile', { username: 'ExampleNews' }],
  ['https://flipboard.com/@example/followers', 'profile', { username: 'example' }],
  ['https://flipboard.com/@example/following', 'profile', { username: 'example' }],
  ['https://flipboard.com/@example/magazines', 'profile', { username: 'example' }],
  [
    'https://flipboard.com/@example/business-arsskhdiz',
    'magazine',
    { username: 'example', magazine: 'business-arsskhdiz' },
  ],
  [
    'https://flipboard.com/@example/the-fight-against-racism-1hgl9qashpnbq7av',
    'magazine',
    { username: 'example', magazine: 'the-fight-against-racism-1hgl9qashpnbq7av' },
  ],
  ['https://flipboard.com/topic/technology', 'topic', { topic: 'technology' }],
  ['https://flipboard.com/@example.rss', 'profile', { username: 'example' }],
  ['https://flipboard.com/@example/followers.rss', 'profile', { username: 'example' }],
  ['https://flipboard.com/@example/following.rss', 'profile', { username: 'example' }],
  ['https://flipboard.com/@example/magazines.rss', 'profile', { username: 'example' }],
  [
    'https://flipboard.com/@example/business-arsskhdiz.rss',
    'magazine',
    { username: 'example', magazine: 'business-arsskhdiz' },
  ],
  ['https://flipboard.com/topic/technology.rss', 'topic', { topic: 'technology' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://flipboard.com/Topic/technology', 'topic', { topic: 'technology' }],
  ['https://flipboard.com/@example/', 'profile', { username: 'example' }],
  ['https://www.flipboard.com/@example', 'profile', { username: 'example' }],
  ['https://flipboard.com/@example/Followers', 'profile', { username: 'example' }],
]

const refusedPageValues: Array<string> = [
  'https://flipboard.com/topic',
  'https://flipboard.com/@example/business-arsskhdiz/a-lx3ygqVrTUGLodLkg_7x2g',
  'https://flipboard.com/explore',
  'https://flipboard.com/section/technology',
  'https://flipboard.com/signup',
  'https://flipboard.com/@',
  'https://flipboard.com/',
  'https://example.com/@example',
]

describe('flipboard', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://flipboard.com/Topic/technology'
    const page = flipboard.readUrl(value)

    expect(page?.key).toBe('topic')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(flipboard, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(flipboard.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(flipboard, [value, key, params], true)
    })
  })
})
