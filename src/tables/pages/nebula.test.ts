import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { nebula } from './nebula.js'

const pageCases: Array<PageCase> = [
  ['https://nebula.tv/alicescience', 'channel', { slug: 'alicescience' }],
  ['https://nebula.tv/alicescience/videos/some-video', 'channel', { slug: 'alicescience' }],
  ['https://nebula.tv/', 'explore', {}],
  ['https://nebula.tv/videos', 'explore', {}],
  ['https://nebula.tv/videos/alicescience-why-ships-float', 'explore', {}],
  ['https://nebula.tv/explore?category=Science', 'explore', { category: 'Science' }],
  ['https://nebula.tv', 'explore', {}],
  ['https://nebula.tv/explore', 'explore', {}],
  ['https://nebula.tv/explore/podcasts', 'explore', {}],
  ['https://nebula.tv/videos?category=technology', 'explore', { category: 'technology' }],
  [
    'https://nebula.tv/explore/videos?category=science%2Ftech',
    'explore',
    { category: 'science/tech' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.nebula.tv/alicescience', 'channel', { slug: 'alicescience' }],
  ['https://nebula.tv/Explore', 'explore', {}],
  ['https://nebula.tv/Videos', 'explore', {}],
]

const refusedPageValues: Array<string> = ['https://example.com/alicescience', 'https://example.com']

describe('nebula', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(nebula, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(nebula.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://nebula.tv/Videos'
    const page = nebula.readUrl(value)

    expect(page?.key).toBe('explore')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(nebula, [value, key, params], true)
    })
  })
})
