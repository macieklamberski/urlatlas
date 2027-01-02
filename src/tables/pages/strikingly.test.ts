import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { strikingly } from './strikingly.js'

const pageCases: Array<PageCase> = [
  ['https://upgplus.mystrikingly.com/', 'site', { host: 'upgplus.mystrikingly.com' }],
  ['https://upgplus.mystrikingly.com/blog', 'site', { host: 'upgplus.mystrikingly.com' }],
  ['https://upgplus.mystrikingly.com/blog/feed.xml', 'site', { host: 'upgplus.mystrikingly.com' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://upgplus.mystrikingly.com/blog/hello-world', 'https://upgplus.mystrikingly.com/'],
  ['https://upgplus.mystrikingly.com/blog/feed.xml', 'https://upgplus.mystrikingly.com/'],
]

describe('strikingly', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(strikingly, [value, key, params], false)
  })

  it('should return undefined for the apex', () => {
    const value = 'https://mystrikingly.com/'

    expect(strikingly.readUrl(value)).toBeUndefined()
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(strikingly.getMainUrl(value)).toBe(expected)
  })
})
