import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { soundwise } from './soundwise.js'

const pageCases: Array<PageCase> = [
  [
    'https://mysoundwise.com/soundcasts/1508293913676s',
    'soundcast',
    { soundcastId: '1508293913676s' },
  ],
  [
    'https://app.mysoundwise.com/soundcasts/1508293913676s',
    'soundcast',
    { soundcastId: '1508293913676s' },
  ],
  [
    'https://app.mysoundwise.com/rss/1508293913676s',
    'soundcast',
    { soundcastId: '1508293913676s' },
  ],
  ['https://mysoundwise.com/rss/1508293913676s', 'soundcast', { soundcastId: '1508293913676s' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://app.mysoundwise.com/soundcasts/1508293913676s',
    'https://mysoundwise.com/soundcasts/1508293913676s',
  ],
  [
    'https://app.mysoundwise.com/rss/1508293913676s',
    'https://mysoundwise.com/soundcasts/1508293913676s',
  ],
  [
    'https://mysoundwise.com/rss/1508293913676s/',
    'https://mysoundwise.com/soundcasts/1508293913676s',
  ],
]

describe('soundwise', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(soundwise, [value, key, params], false)
  })

  it('should return undefined for a publisher', () => {
    const value = 'https://mysoundwise.com/publishers/1502319593437p'

    expect(soundwise.readUrl(value)).toBeUndefined()
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(soundwise.getMainUrl(value)).toBe(expected)
  })
})
