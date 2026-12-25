import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { captivate } from './captivate.js'

const pageCases: Array<PageCase> = [
  ['https://myshow.captivate.fm/', 'show', { slug: 'myshow' }],
  ['https://alice-podcast.captivate.fm', 'show', { slug: 'alice-podcast' }],
  ['http://alice-podcast.captivate.fm/', 'show', { slug: 'alice-podcast' }],
  ['https://alice-podcast.captivate.fm/listen', 'show', { slug: 'alice-podcast' }],
  ['https://alice-podcast.captivate.fm/episodes', 'show', { slug: 'alice-podcast' }],
  ['https://feeds.captivate.fm/alice-podcast/', 'show', { slug: 'alice-podcast' }],
  ['https://feeds.captivate.fm/alice-podcast/latest/', 'show', { slug: 'alice-podcast' }],
  ['https://feeds.captivate.fm/alice-podcast/bonus/', 'show', { slug: 'alice-podcast' }],
  ['https://feeds.captivate.fm/n/example-network/', 'network', { network: 'example-network' }],
]

const refusedPageValues: Array<string> = [
  'https://www.alice-podcast.captivate.fm/',
  'https://captivate.fm/',
  'https://captivate.fm',
  'https://www.captivate.fm/',
  'https://a.b.captivate.fm/',
  'https://example.com/',
]

describe('captivate', () => {
  it('should build the page of a show on its own host', () => {
    const value = { slug: 'alice-podcast' }
    const expected = 'https://alice-podcast.captivate.fm'

    expect(captivate.buildUrl('show', value)).toBe(expected)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(captivate, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(captivate.readUrl(value)).toBeUndefined()
  })
})
