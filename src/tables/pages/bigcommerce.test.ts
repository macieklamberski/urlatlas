import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { bigcommerce } from './bigcommerce.js'

const pageCases: Array<PageCase> = [
  [
    'https://www.example.com/search.php?search_query=hat',
    'search',
    { query: 'hat', scheme: 'https', host: 'www.example.com' },
  ],
  [
    'https://www.example.com/search.php?search_query=red%20hat',
    'search',
    { query: 'red hat', scheme: 'https', host: 'www.example.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.example.com/hats/?search_query=hat',
  'https://www.example.com/search.php',
  'https://www.example.com/',
]

describe('bigcommerce', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(bigcommerce, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { isAnyHost: true }

    expect(bigcommerce.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.example.com/Search.php?search_query=hat'
    const options = { isAnyHost: true }
    const page = bigcommerce.readUrl(value, options)

    expect(page?.key).toBe('search')
    expect(page?.isLenientMatch).toBe(true)
  })
})
