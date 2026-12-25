import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { powerpress } from './powerpress.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/blog/?powerpress_pinw=123-podcast',
    'player',
    { episode: '123-podcast', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/?powerpress_pinw=123-podcast',
    'player',
    { episode: '123-podcast', scheme: 'https', host: 'example.com' },
  ],
]

const refusedPageValues: Array<string> = ['https://example.com/blog/2024/01/episode-1/']

describe('powerpress', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(powerpress, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { isAnyHost: true }

    expect(powerpress.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/blog/?Powerpress_pinw=123-podcast'
    const options = { isAnyHost: true }
    const page = powerpress.readUrl(value, options)

    expect(page?.key).toBe('player')
    expect(page?.isLenientMatch).toBe(true)
  })
})
