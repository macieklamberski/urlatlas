import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { piperka } from './piperka.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://piperka.net/readers.html?cid=4445', 'https://piperka.net/info.html?cid=4445'],
  ['https://piperka.net/s/rss/4445', 'https://piperka.net/info.html?cid=4445'],
]

const pageCases: Array<PageCase> = [
  ['https://piperka.net/info.html?cid=4445', 'comic', { comicId: '4445', scheme: 'https' }],
  [
    'https://piperka.net/readers.html?cid=4445',
    'comic',
    { page: 'readers.html', comicId: '4445', scheme: 'https' },
  ],
  ['https://piperka.net/s/rss/4445', 'comic', { comicId: '4445', scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://piperka.net/map/?cid=4445', 'comic', { page: 'map', comicId: '4445', scheme: 'https' }],
  ['https://www.piperka.net/info.html?cid=4445', 'comic', { comicId: '4445', scheme: 'https' }],
]

describe('piperka', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(piperka, [value, key, params], false)
  })

  it('should return undefined for the list of comics', () => {
    const value = 'https://piperka.net/browse.html?offset=63'

    expect(piperka.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(piperka, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(piperka.getMainUrl(value)).toBe(expected)
  })
})
