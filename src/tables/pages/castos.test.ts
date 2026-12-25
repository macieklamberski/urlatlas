import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { castos } from './castos.js'

const pageCases: Array<PageCase> = [
  ['https://myshow.castos.com/', 'show', { slug: 'myshow', domain: 'castos.com', scheme: 'https' }],
  [
    'https://alice-podcast.castos.com/episodes/first-episode',
    'show',
    {
      slug: 'alice-podcast',
      domain: 'castos.com',
      scheme: 'https',
    },
  ],
  [
    'http://alice-podcast.castos.com/',
    'show',
    { slug: 'alice-podcast', domain: 'castos.com', scheme: 'http' },
  ],
  ['https://feeds.castos.com/abc12', 'feedHost', { scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://castos.com/',
  'https://www.castos.com',
  'https://blog.example.castos.com',
  'https://example.com/',
]

describe('castos', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(castos, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(castos.readUrl(value)).toBeUndefined()
  })
})
