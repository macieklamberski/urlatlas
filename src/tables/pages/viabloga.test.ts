import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { viabloga } from './viabloga.js'

const pageCases: Array<PageCase> = [
  ['http://alice.viabloga.com/', 'blog', { host: 'alice.viabloga.com', scheme: 'http' }],
  [
    'http://alice.viabloga.com/news/canal-du-midi',
    'blog',
    { host: 'alice.viabloga.com', scheme: 'http' },
  ],
  [
    'http://alice.viabloga.com/cinema.shtml',
    'category',
    { host: 'alice.viabloga.com', category: 'cinema', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'http://www.alice.viabloga.com/',
  'http://www.viabloga.com/',
  'http://viabloga.com/',
  'http://example.com/',
]

describe('viabloga', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(viabloga, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(viabloga.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://alice.viabloga.com/news.SHTML'
    const page = viabloga.readUrl(value)

    expect(page?.key).toBe('category')
    expect(page?.isLenientMatch).toBe(true)
  })
})
