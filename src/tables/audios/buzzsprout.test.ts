import { describe, expect, it } from 'bun:test'
import type { AudioCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { buzzsprout } from './buzzsprout.js'

const audioCases: Array<AudioCase> = [
  [
    'https://www.buzzsprout.com/1411126/episodes/15036559.mp3',
    'episode',
    { scheme: 'https', podcastId: '1411126', episodeId: '15036559' },
  ],
  [
    'https://www.buzzsprout.com/1411126/15036559.mp3',
    'episode',
    { scheme: 'https', host: 'www.buzzsprout.com', podcastId: '1411126', episodeId: '15036559' },
  ],
  [
    'https://www.buzzsprout.com/1873767/episodes/9397774-1-simple-way-to-effectively-manage-your-church-w-matt-morrison.mp3',
    'episode',
    {
      scheme: 'https',
      host: 'www.buzzsprout.com',
      podcastId: '1873767',
      episodeId: '9397774',
      slug: '1-simple-way-to-effectively-manage-your-church-w-matt-morrison',
    },
  ],
]

const refusedAudioValues: Array<string> = [
  'https://www.buzzsprout.com/1411126/15036559',
  'https://www.buzzsprout.com/1411126/15036559.js',
  'https://evil.test/1411126/15036559.mp3',
]

const audioMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.buzzsprout.com/2001877/episodes/16301066-castine-s-acquisition-of-researchpool-a-conversation-with-the-decision-makers.mp3?utm_source=example.com',
    'https://www.buzzsprout.com/2001877/episodes/16301066.mp3',
  ],
  [
    'https://www.buzzsprout.com/1411126/15036559.mp3',
    'https://www.buzzsprout.com/1411126/episodes/15036559.mp3',
  ],
  [
    'https://www.buzzsprout.com/1411126/episodes/15036559-.mp3',
    'https://www.buzzsprout.com/1411126/episodes/15036559.mp3',
  ],
  [
    'https://www.buzzsprout.com/1411126/15036559-.mp3',
    'https://www.buzzsprout.com/1411126/episodes/15036559.mp3',
  ],
  [
    'https://www.buzzsprout.com/1873767/9397774-1-simple-way-to-effectively-manage-your-church-w-matt-morrison.mp3',
    'https://www.buzzsprout.com/1873767/episodes/9397774.mp3',
  ],
  [
    'https://buzzsprout.com/1411126/episodes/15036559.mp3',
    'https://www.buzzsprout.com/1411126/episodes/15036559.mp3',
  ],
]

describe('buzzsprout', () => {
  it.each(audioCases)('should read %s as the %s audio', (value, key, params) => {
    expectRead(buzzsprout, [value, key, params], false)
  })

  it.each(refusedAudioValues)('should return undefined for %s', (value) => {
    expect(buzzsprout.readUrl(value)).toBeUndefined()
  })

  it.each(audioMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(buzzsprout, [value, expected], false)
  })

  it('should build the mp3 of an episode', () => {
    const values = {
      podcastId: '1411126',
      episodeId: '15036559',
      slug: 'episode-title',
    }
    const expected = 'https://www.buzzsprout.com/1411126/episodes/15036559.mp3'

    expect(buzzsprout.buildUrl('episode', values)).toBe(expected)
  })
})
