import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { buzzsprout } from './buzzsprout.js'

const pageCases: Array<PageCase> = [
  ['https://www.buzzsprout.com/1765577', 'podcast', { podcastId: '1765577' }],
  ['https://www.buzzsprout.com/1765577/episodes/some-episode', 'podcast', { podcastId: '1765577' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://buzzsprout.com/1765577', 'podcast', { podcastId: '1765577' }],
]

const refusedPageValues: Array<string> = [
  'https://www.buzzsprout.com/features',
  'https://example.com/1765577',
  'https://buzzsprout.com',
  'https://example.com',
  'https://example.com/',
  'https://www.buzzsprout.com/',
  'https://www.buzzsprout.com/about',
]

describe('buzzsprout', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(buzzsprout, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(buzzsprout.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(buzzsprout, [value, key, params], true)
    })
  })
})
