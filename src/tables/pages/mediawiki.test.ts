import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { mediawiki } from './mediawiki.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.org/w/api.php?action=rsd',
    'rsd',
    { scheme: 'https', host: 'example.org', base: ['w'] },
  ],
  ['http://example.org/api.php?action=rsd', 'rsd', { scheme: 'http', host: 'example.org' }],
]

const refusedAnyHostPageValues: Array<string> = [
  'https://example.org/w/api.php?action=query',
  'https://example.org/w/api.php',
  'https://example.org/wiki/Main_Page',
]

describe('mediawiki', () => {
  it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
    expectRead(mediawiki, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedAnyHostPageValues)('should return undefined on any host for %s', (value) => {
    const options = { isAnyHost: true }

    expect(mediawiki.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.org/w/Api.php?action=rsd'
    const options = { isAnyHost: true }
    const page = mediawiki.readUrl(value, options)

    expect(page?.key).toBe('rsd')
    expect(page?.isLenientMatch).toBe(true)
  })
})
