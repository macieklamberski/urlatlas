import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { pinecast } from './pinecast.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://pinecast.com/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
    'episode',
    { episodeId: 'fd8fd547-b572-4ff7-ae71-b8c944b7a471' },
  ],
  [
    'https://pinecast.com/player/3bd03284-caa4-49c3-9f6c-c2e65a269b73?theme=thick',
    'episode',
    { episodeId: '3bd03284-caa4-49c3-9f6c-c2e65a269b73' },
  ],
  [
    'http://pinecast.com/player/463fa99c-b84c-464e-95fe-d679dd91c938',
    'episode',
    { episodeId: '463fa99c-b84c-464e-95fe-d679dd91c938' },
  ],
  [
    'https://pinecast.com/embed/player_playlist/hallo-hvem-er-det',
    'playlist',
    { slug: 'hallo-hvem-er-det' },
  ],
  [
    'https://pinecast.com/embed/player_playlist/untangling-ourselves?color.primary=ff0000',
    'playlist',
    { slug: 'untangling-ourselves' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://pinecast.com/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471/',
    'episode',
    { episodeId: 'fd8fd547-b572-4ff7-ae71-b8c944b7a471' },
  ],
  [
    'https://pinecast.com/PLAYER/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
    'episode',
    { episodeId: 'fd8fd547-b572-4ff7-ae71-b8c944b7a471' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://pinecast.com/x/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
  'https://pinecast.com/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471/extra',
  'https://pinecast.com/player/',
  'https://pinecast.com/listen/463fa99c-b84c-464e-95fe-d679dd91c938.mp3',
  'https://pinecast.com/embed/player_playlist/',
  'https://pinecast.com/embed/player_playlist/untangling-ourselves/extra',
  'https://pinecast.com/x/embed/player_playlist/untangling-ourselves',
  'https://www.pinecast.com/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
  'https://evil.test/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://pinecast.com/player/463fa99c-b84c-464e-95fe-d679dd91c938?theme=minimal',
    'https://pinecast.com/player/463fa99c-b84c-464e-95fe-d679dd91c938',
  ],
  [
    'http://pinecast.com/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
    'https://pinecast.com/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
  ],
  [
    'https://pinecast.com/embed/player_playlist/hallo-hvem-er-det?color.primary=ff0000',
    'https://pinecast.com/embed/player_playlist/hallo-hvem-er-det',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://pinecast.com/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471/',
    'https://pinecast.com/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
  ],
  [
    'https://pinecast.com/PLAYER/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
    'https://pinecast.com/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
  ],
  [
    'https://pinecast.com/embed/player_playlist/hallo-hvem-er-det/',
    'https://pinecast.com/embed/player_playlist/hallo-hvem-er-det',
  ],
  [
    'https://pinecast.com/EMBED/player_playlist/hallo-hvem-er-det',
    'https://pinecast.com/embed/player_playlist/hallo-hvem-er-det',
  ],
]

describe('pinecast', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(pinecast, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(pinecast.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(pinecast, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(pinecast, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(pinecast, [value, expected], true)
    })
  })
})
