import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { redcircle } from './redcircle.js'

const pageCases: Array<PageCase> = [
  [
    'https://redcircle.com/shows/japanese-with-alice',
    'slug',
    { host: 'redcircle.com', slug: 'japanese-with-alice', scheme: 'https' },
  ],
  [
    'https://redcircle.com/shows/japanese-with-alice/ep/0af0d3c2',
    'slug',
    { host: 'redcircle.com', slug: 'japanese-with-alice', scheme: 'https' },
  ],
  [
    'https://redcircle.com/shows/7a4e5c0d-5b1f-4c4e-9b7a-2f3d4e5f6a7b',
    'show',
    { host: 'redcircle.com', showUuid: '7a4e5c0d-5b1f-4c4e-9b7a-2f3d4e5f6a7b', scheme: 'https' },
  ],
  [
    'https://www.redcircle.com/shows/7a4e5c0d-5b1f-4c4e-9b7a-2f3d4e5f6a7b/ep/0af0d3c2',
    'show',
    {
      host: 'www.redcircle.com',
      showUuid: '7a4e5c0d-5b1f-4c4e-9b7a-2f3d4e5f6a7b',
      scheme: 'https',
    },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/shows/7a4e5c0d-5b1f-4c4e-9b7a-2f3d4e5f6a7b',
  'https://redcircle.com/showsx/japanese-with-alice',
  'https://redcircle.com/',
]

describe('redcircle', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(redcircle, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(redcircle.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://redcircle.com/Shows/japanese-with-alice'
    const page = redcircle.readUrl(value)

    expect(page?.key).toBe('slug')
    expect(page?.isLenientMatch).toBe(true)
  })
})
