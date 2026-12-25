import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { jellypod } from './jellypod.js'

const pageCases: Array<PageCase> = [
  [
    'https://alice-podcast.jellypod.com/',
    'show',
    { host: 'alice-podcast.jellypod.com', scheme: 'https' },
  ],
  [
    'https://alice-podcast.jellypod.com/episodes/0b6f2c1e-4d3a-4f5b-9c8d-7e6f5a4b3c2d',
    'show',
    {
      host: 'alice-podcast.jellypod.com',
      scheme: 'https',
    },
  ],
  [
    'http://alice-podcast.jellypod.com/',
    'show',
    { host: 'alice-podcast.jellypod.com', scheme: 'http' },
  ],
  [
    'https://alice-podcast.jellypod.com/rss',
    'show',
    { host: 'alice-podcast.jellypod.com', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.alice-podcast.jellypod.com/',
  'https://jellypod.com/',
  'https://www.jellypod.com/',
  'https://example.com/',
]

describe('jellypod', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(jellypod, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(jellypod.readUrl(value)).toBeUndefined()
  })
})
