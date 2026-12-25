import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { postype } from './postype.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.postype.com/',
    'subdomain',
    { channel: 'example', domain: 'postype.com', scheme: 'https' },
  ],
  [
    'http://example.postype.com/',
    'subdomain',
    { channel: 'example', domain: 'postype.com', scheme: 'http' },
  ],
  ['https://www.postype.com/@example', 'channel', { channel: 'example' }],
  ['https://www.postype.com/@example/post/23216701', 'post', { channel: 'example' }],
  [
    'https://example.postype.com/series',
    'subdomain',
    { channel: 'example', domain: 'postype.com', scheme: 'https' },
  ],
  [
    'https://example.postype.com/rss',
    'subdomain',
    { channel: 'example', domain: 'postype.com', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://postype.com/@example', 'channel', { channel: 'example' }],
  ['https://postype.com/@example/', 'channel', { channel: 'example' }],
]

const refusedPageValues: Array<string> = [
  'https://www.postype.com/@',
  'https://www.postype.com/explore',
  'https://www.postype.com/',
  'https://a.b.postype.com',
  'https://example.com/@example',
]

describe('postype', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(postype, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(postype.readUrl(value)).toBeUndefined()
  })

  it('should read the feed of a channel as the channel page', () => {
    const value = 'https://www.postype.com/@example/rss'
    const expected = {
      key: 'channel',
      values: { channel: 'example', scheme: 'https' },
    }

    expect(postype.readUrl(value)).toEqual(expect.objectContaining(expected))
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(postype, [value, key, params], true)
    })
  })
})
