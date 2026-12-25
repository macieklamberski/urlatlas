import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { sverigesRadio } from './sverigesRadio.js'

const pageCases: Array<PageCase> = [
  [
    'https://sverigesradio.se/sida/default.aspx?programid=2519',
    'legacy-program',
    { scheme: 'https', host: 'sverigesradio.se', programId: '2519' },
  ],
  [
    'https://sverigesradio.se/avsnitt?programid=1234',
    'legacy-program',
    { scheme: 'https', host: 'sverigesradio.se', programId: '1234' },
  ],
  [
    'https://www.sverigesradio.se/poddar/p3-dokumentar',
    'program',
    { scheme: 'https', host: 'www.sverigesradio.se', slug: 'p3-dokumentar' },
  ],
  [
    'https://sverigesradio.se/morgonpodden/textarkiv',
    'program',
    { scheme: 'https', host: 'sverigesradio.se', slug: 'morgonpodden' },
  ],
  [
    'https://sverigesradio.se/morgonpodden?programid=abc',
    'program',
    { scheme: 'https', host: 'sverigesradio.se', slug: 'morgonpodden' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://sverigesradio.se/',
  'https://sverigesradio.se/ettan.aspx',
  'https://example.com/ekot',
]

describe('sverigesRadio', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(sverigesRadio, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(sverigesRadio.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.sverigesradio.se/Poddar/p3-dokumentar'
    const page = sverigesRadio.readUrl(value)

    expect(page?.key).toBe('program')
    expect(page?.isLenientMatch).toBe(true)
  })
})
