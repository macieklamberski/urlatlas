import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { ximalaya } from './ximalaya.js'

const pageCases: Array<PageCase> = [
  ['https://www.ximalaya.com/album/12345', 'album', { albumId: '12345' }],
  ['https://www.ximalaya.com/123/album/12345', 'album', { userId: '123', albumId: '12345' }],
  ['https://www.ximalaya.com/album/1', 'album', { albumId: '1' }],
  ['https://www.ximalaya.com/album/203355', 'album', { albumId: '203355' }],
  ['https://www.ximalaya.com/album/203355/track/12345', 'album', { albumId: '203355' }],
  [
    'https://www.ximalaya.com/61425525/album/6912905',
    'album',
    { userId: '61425525', albumId: '6912905' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://ximalaya.com/album/203355', 'album', { albumId: '203355' }],
]

const refusedPageValues: Array<string> = [
  'https://www.ximalaya.com/album/203355abc',
  'https://www.ximalaya.com/',
  'https://example.com/album/12345',
  'https://example.com',
  'https://example.com/',
  'https://www.ximalaya.com/category/1',
  'https://www.ximalaya.com/album/abc',
]

describe('ximalaya', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.ximalaya.com/Album/203355'
    const expected = 'album'
    const page = ximalaya.readUrl(value)

    expect(page?.key).toBe(expected)
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(ximalaya, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(ximalaya.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(ximalaya, [value, key, params], true)
    })
  })
})
