import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { art19 } from './art19.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd/embed',
    'episode',
    { show: 'broadcast-dialogue', episode: '949de556-7d25-406a-8a27-9823364183bd' },
  ],
  [
    'https://art19.com/shows/broadcast-dialogue/episodes/949DE556-7D25-406A-8A27-9823364183BD/embed',
    'episode',
    { show: 'broadcast-dialogue', episode: '949DE556-7D25-406A-8A27-9823364183BD' },
  ],
  [
    'https://www.art19.com/shows/58dacbdc-646e-4585-9914-19c3de11d1ba/episodes/667d066a-45eb-4526-9338-1e5a9f6aa180/embed?type=micro',
    'episode',
    {
      host: 'www.art19.com',
      show: '58dacbdc-646e-4585-9914-19c3de11d1ba',
      episode: '667d066a-45eb-4526-9338-1e5a9f6aa180',
      scheme: 'https',
    },
  ],
  ['http://art19.com/shows/broadcast-dialogue/embed', 'show', { show: 'broadcast-dialogue' }],
  [
    'https://art19.com/shows/58dacbdc-646e-4585-9914-19c3de11d1ba/embed',
    'show',
    { show: '58dacbdc-646e-4585-9914-19c3de11d1ba' },
  ],
  [
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd',
    'episode',
    {
      host: 'art19.com',
      show: 'broadcast-dialogue',
      episode: '949de556-7d25-406a-8a27-9823364183bd',
      scheme: 'https',
    },
  ],
  [
    'https://art19.com/shows/broadcast-dialogue',
    'show',
    { host: 'art19.com', show: 'broadcast-dialogue', scheme: 'https' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd/embed/?theme=dark-blue',
    'episode',
    { show: 'broadcast-dialogue', episode: '949de556-7d25-406a-8a27-9823364183bd' },
  ],
  [
    'https://art19.com/SHOWS/broadcast-dialogue/EPISODES/949de556-7d25-406a-8a27-9823364183bd/EMBED',
    'episode',
    { show: 'broadcast-dialogue', episode: '949de556-7d25-406a-8a27-9823364183bd' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://art19.com/shows/broadcast-dialogue/episodes',
  'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd/extra',
  'https://art19.com/shows/broadcast-dialogue/embed/extra',
  'https://art19.com/x/shows/broadcast-dialogue/embed',
  'https://art19.com/shows/broadcast-dialogue/x/949de556-7d25-406a-8a27-9823364183bd/embed',
  'https://rss.art19.com/episodes/949de556-7d25-406a-8a27-9823364183bd.mp3',
  'https://example.com/shows/broadcast-dialogue/embed',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd/embed?theme=dark-blue',
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd/embed',
  ],
  [
    'https://www.art19.com/shows/58dacbdc-646e-4585-9914-19c3de11d1ba/episodes/667d066a-45eb-4526-9338-1e5a9f6aa180/embed?type=micro',
    'https://art19.com/shows/58dacbdc-646e-4585-9914-19c3de11d1ba/episodes/667d066a-45eb-4526-9338-1e5a9f6aa180/embed',
  ],
  [
    'http://art19.com/shows/broadcast-dialogue/embed',
    'https://art19.com/shows/broadcast-dialogue/embed',
  ],
  [
    'https://www.art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd',
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd/embed',
  ],
  [
    'https://art19.com/shows/58dacbdc-646e-4585-9914-19c3de11d1ba',
    'https://art19.com/shows/58dacbdc-646e-4585-9914-19c3de11d1ba/embed',
  ],
  [
    'https://art19.com/shows/broadcast-dialogue/episodes/949DE556-7D25-406A-8A27-9823364183BD/embed',
    'https://art19.com/shows/broadcast-dialogue/episodes/949DE556-7D25-406A-8A27-9823364183BD/embed',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd/embed/?theme=dark-blue',
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd/embed',
  ],
  [
    'https://art19.com/SHOWS/broadcast-dialogue/EPISODES/949de556-7d25-406a-8a27-9823364183bd/EMBED',
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd/embed',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd/embed',
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd',
  ],
  [
    'https://art19.com/shows/broadcast-dialogue/embed',
    'https://art19.com/shows/broadcast-dialogue',
  ],
]

describe('art19', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(art19, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(art19.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(art19, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(art19.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(art19, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(art19, [value, expected], true)
    })
  })
})
