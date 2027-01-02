import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { theOldReader } from './theOldReader.js'

const pageCases: Array<PageCase> = [
  ['https://theoldreader.com/profile/JpEncausse', 'profile', { userId: 'JpEncausse' }],
  ['https://theoldreader.com/profile/JpEncausse.rss', 'profile', { userId: 'JpEncausse' }],
  ['https://theoldreader.com/profile/JpEncausse/followers', 'profile', { userId: 'JpEncausse' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://theoldreader.com/profile/JpEncausse.rss/', 'profile', { userId: 'JpEncausse' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://theoldreader.com/profile/JpEncausse.rss',
    'https://theoldreader.com/profile/JpEncausse',
  ],
  [
    'https://theoldreader.com/profile/JpEncausse/followers',
    'https://theoldreader.com/profile/JpEncausse',
  ],
]

describe('theOldReader', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(theOldReader, [value, key, params], false)
  })

  it('should return undefined for the trending posts', () => {
    const value = 'https://theoldreader.com/posts/trending'

    expect(theOldReader.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(theOldReader, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(theOldReader.getMainUrl(value)).toBe(expected)
  })
})
