import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { hubzilla } from './hubzilla.js'

const rootPageCases: Array<PageCase> = [
  [
    'https://example.org/channel/alice',
    'channel',
    { channel: 'alice', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/@alice',
    'channel',
    { channel: 'alice', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/profile/alice',
    'channel',
    { channel: 'alice', scheme: 'https', host: 'example.org' },
  ],
]

const refusedPageValues: Array<string> = ['https://example.org/']

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.org/feed/alice', 'https://example.org/channel/alice'],
  ['https://example.org/hub/feed/alice', 'https://example.org/hub/channel/alice'],
]

describe('hubzilla', () => {
  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expect(hubzilla.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.org/Channel/alice'
    const options = { base: [] }
    const expected = 'channel'
    const page = hubzilla.readUrl(value, options)

    expect(page?.key).toBe(expected)
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(rootPageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(hubzilla, [value, key, params], false, { base: [] })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { base: [] }

    expect(hubzilla.readUrl(value, options)).toBeUndefined()
  })
})
