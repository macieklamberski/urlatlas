import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { buzzsprout } from './buzzsprout.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.buzzsprout.com/1735722',
    'show',
    { scheme: 'https', host: 'www.buzzsprout.com', podcastId: '1735722' },
  ],
  [
    'https://www.buzzsprout.com/1765577/12345678-some-episode?client_source=small_player&iframe=true',
    'episode',
    { podcastId: '1765577', episodeId: '12345678', slug: 'some-episode' },
  ],
  [
    'https://www.buzzsprout.com/1765577/12345678?iframe=true',
    'episode',
    { podcastId: '1765577', episodeId: '12345678' },
  ],
  [
    'https://www.buzzsprout.com/1765577/episodes/12345678',
    'episode',
    { scheme: 'https', host: 'www.buzzsprout.com', podcastId: '1765577', episodeId: '12345678' },
  ],
  [
    'https://www.buzzsprout.com/1765577/12345678-some-episode.js?container_id=player&player=small',
    'episode',
    {
      scheme: 'https',
      host: 'www.buzzsprout.com',
      podcastId: '1765577',
      episodeId: '12345678',
      slug: 'some-episode',
    },
  ],
  [
    'https://buzzsprout.com/1765577/12345678.js',
    'episode',
    { scheme: 'https', host: 'buzzsprout.com', podcastId: '1765577', episodeId: '12345678' },
  ],
  [
    'https://www.buzzsprout.com/1765577.js?container_id=player&player=large',
    'show',
    { scheme: 'https', host: 'www.buzzsprout.com', podcastId: '1765577' },
  ],
  [
    'https://www.buzzsprout.com/1765577.js?player=large&tags=bonus',
    'show',
    { scheme: 'https', host: 'www.buzzsprout.com', podcastId: '1765577', tags: 'bonus' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.buzzsprout.com/1765577/12345678-some-episode.mp3',
  'https://www.buzzsprout.com/1765577/about',
  'https://example.com/1765577/12345678',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.buzzsprout.com/1735722', 'https://www.buzzsprout.com/1735722?iframe=true'],
  [
    'https://www.buzzsprout.com/1765577/episodes/12345678',
    'https://www.buzzsprout.com/1765577/12345678?iframe=true',
  ],
  [
    'https://www.buzzsprout.com/1765577.js?container_id=player&player=large&tags=bonus',
    'https://www.buzzsprout.com/1765577?iframe=true&tags=bonus',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.buzzsprout.com/231452?iframe=true', 'https://www.buzzsprout.com/231452'],
  [
    'https://www.buzzsprout.com/1735722/8166676?iframe=true',
    'https://www.buzzsprout.com/1735722/episodes/8166676',
  ],
  [
    'https://www.buzzsprout.com/231452?iframe=true&tags=interview',
    'https://www.buzzsprout.com/231452',
  ],
  [
    'https://www.buzzsprout.com/1735722/8166676-some-slug?iframe=true',
    'https://www.buzzsprout.com/1735722/episodes/8166676',
  ],
]

describe('buzzsprout', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(buzzsprout, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(buzzsprout.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(buzzsprout, [value, expected], false)
  })

  it('should build the embed of an episode', () => {
    const value = {
      podcastId: '1765577',
      episodeId: '12345678',
    }
    const expected = 'https://www.buzzsprout.com/1765577/12345678?iframe=true'

    expect(buzzsprout.buildUrl('episode', value)).toBe(expected)
  })

  it('should build the embed of a show', () => {
    const value = { podcastId: '1765577' }
    const expected = 'https://www.buzzsprout.com/1765577?iframe=true'

    expect(buzzsprout.buildUrl('show', value)).toBe(expected)
  })

  it('should build the embed of a show by its tags', () => {
    const value = {
      podcastId: '1765577',
      tags: 'bonus',
    }
    const expected = 'https://www.buzzsprout.com/1765577?iframe=true&tags=bonus'

    expect(buzzsprout.buildUrl('show', value)).toBe(expected)
  })

  it('should return undefined for an episode id that is not digits', () => {
    const value = {
      podcastId: '1765577',
      episodeId: 'about',
    }

    expect(buzzsprout.buildUrl('episode', value)).toBeUndefined()
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(buzzsprout.getPageUrl(value)).toBe(expected)
  })
})
