import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectSchemeRead } from '../../platforms/cases.js'
import { simplecast } from './simplecast.js'

const pageCases: Array<PageCase> = [
  ['https://alice.simplecast.com/', 'show', { show: 'alice', scheme: 'https' }],
  ['https://alice.simplecast.com', 'show', { show: 'alice', scheme: 'https' }],
  ['http://alice.simplecast.com/episodes/some-episode', 'show', { show: 'alice', scheme: 'http' }],
  ['https://alice.simplecast.fm/', 'show', { show: 'alice', scheme: 'https' }],
  ['https://feeds.simplecast.com/Ab3cDe9F', 'feedHost', {}],
  ['https://feeds.simplecast.com', 'feedHost', {}],
  ['https://rss.simplecast.com/podcasts/4789/rss', 'feedHost', {}],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://alice.simplecast.fm/', 'https://alice.simplecast.com/'],
  ['http://alice.simplecast.fm/', 'http://alice.simplecast.com/'],
]

const refusedPageValues: Array<string> = [
  'https://simplecast.com/',
  'https://www.simplecast.com/',
  'https://simplecast.fm/',
  'https://blog.alice.simplecast.com/',
  'https://example.com/',
]

describe('simplecast', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(simplecast, [value, key, params], false)
  })

  it.each(pageMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(simplecast, [value, expected], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(simplecast.readUrl(value)).toBeUndefined()
  })
})
