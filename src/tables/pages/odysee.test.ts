import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectSchemeRead } from '../../platforms/cases.js'
import { odysee } from './odysee.js'

const pageCases: Array<PageCase> = [
  ['https://odysee.com/@alice:f', 'channel', { name: 'alice', claimId: 'f' }],
  ['https://odysee.com/@alice', 'channel', { name: 'alice' }],
  ['https://odysee.com/@lbry:3f/some-video:abc', 'channel', { name: 'lbry', claimId: '3f' }],
  ['https://odysee.com/@Alice:F', 'channel', { name: 'Alice', claimId: 'F' }],
  ['https://odysee.com/@%C3%A9lise', 'channel', { name: 'élise' }],
  ['https://odysee.com/@%C3%A9lise:3f', 'channel', { name: 'élise', claimId: '3f' }],
  ['https://odysee.com/@news%23daily:3f', 'channel', { name: 'news#daily', claimId: '3f' }],
  ['https://odysee.com/%40bob%3A0', 'channel', { name: 'bob', claimId: '0' }],
  ['https://odysee.com/@%E0%A4%A', 'channel', { name: '%E0%A4%A' }],
  [
    'https://odysee.com/@lbry:3fda836a92faaceedfe398225fb9b2ee2ed1f01a',
    'channel',
    { name: 'lbry', claimId: '3fda836a92faaceedfe398225fb9b2ee2ed1f01a' },
  ],
  ['https://lbry.tv/@alice:f', 'channel', { host: 'lbry.tv', name: 'alice', claimId: 'f' }],
  ['https://lbry.tv/@alice', 'channel', { host: 'lbry.tv', name: 'alice' }],
  [
    'https://open.lbry.com/@alice:f',
    'channel',
    { host: 'open.lbry.com', name: 'alice', claimId: 'f' },
  ],
  ['https://open.lbry.com/@alice', 'channel', { host: 'open.lbry.com', name: 'alice' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.odysee.com/@lbry:3f', 'channel', { name: 'lbry', claimId: '3f' }],
]

const refusedPageValues: Array<string> = [
  'https://odysee.com/@lbry:3g',
  'https://odysee.com/$/discover',
  'https://odysee.com/hello-world:a',
  'https://odysee.com/',
  'https://example.com/@alice:f',
  'https://example.com',
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://lbry.tv/@alice:f', 'https://odysee.com/@alice:f'],
  ['https://open.lbry.com/@alice', 'https://odysee.com/@alice'],
]

describe('odysee', () => {
  it.each(pageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(odysee, [value, expected], false)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(odysee, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(odysee.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(odysee, [value, key, params], true)
    })
  })
})
