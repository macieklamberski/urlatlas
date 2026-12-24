import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { podigee } from './podigee.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://cloudonaut.podigee.io/72-serverless-and-devops-a-match/embed?context=external',
    'episode',
    { host: 'cloudonaut.podigee.io', episode: '72-serverless-and-devops-a-match' },
  ],
  [
    'https://cloudonaut.podigee.io/an-unnumbered-episode/embed',
    'episode',
    { scheme: 'https', host: 'cloudonaut.podigee.io', episode: 'an-unnumbered-episode' },
  ],
  [
    'https://alleineistschwer.podigee.io/embed?context=external',
    'podcast',
    { host: 'alleineistschwer.podigee.io' },
  ],
  [
    'https://cloudonaut.podigee.io/embed',
    'podcast',
    { scheme: 'https', host: 'cloudonaut.podigee.io' },
  ],
  [
    'https://redfield.podigee.io/183-r-183/embed?context=external&token=j0d6cKXw8sAaSGMikUmG5A',
    'episode',
    {
      host: 'redfield.podigee.io',
      episode: '183-r-183',
    },
  ],
  [
    'https://redfield.podigee.io/embed?token=j0d6cKXw8sAaSGMikUmG5A',
    'podcast',
    { scheme: 'https', host: 'redfield.podigee.io' },
  ],
  [
    'https://redfield.podigee.io/183-r-183-mit-michaela-schneider-ceo-von-allgaeu-concerts',
    'episode',
    {
      scheme: 'https',
      host: 'redfield.podigee.io',
      episode: '183-r-183-mit-michaela-schneider-ceo-von-allgaeu-concerts',
    },
  ],
  [
    'https://redfield.podigee.io/t97-trailer-das-ist-der-redfield-podcast',
    'episode',
    {
      scheme: 'https',
      host: 'redfield.podigee.io',
      episode: 't97-trailer-das-ist-der-redfield-podcast',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://cloudonaut.podigee.io/72-serverless-and-devops-a-match/embed/',
    'episode',
    { scheme: 'https', host: 'cloudonaut.podigee.io', episode: '72-serverless-and-devops-a-match' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.podigee.io/42-an-episode/embed?context=external',
  'https://www.podigee.io/embed?context=external',
  'https://podigee.io/embed',
  'https://player.podigee-cdn.net/72-an-episode/embed',
  'https://cloudonaut.podigee.io/72-an-episode/embed/extra',
  'https://evil.test/42-an-episode/embed?context=external',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://cloudonaut.podigee.io/72-serverless-and-devops-a-match/embed',
    'https://cloudonaut.podigee.io/72-serverless-and-devops-a-match/embed?context=external',
  ],
  [
    'https://redfield.podigee.io/183-r-183/embed?context=external&token=j0d6cKXw8sAaSGMikUmG5A&utm_source=x',
    'https://redfield.podigee.io/183-r-183/embed?context=external',
  ],
  [
    'https://redfield.podigee.io/183-r-183/embed?token=j0d6cKXw8sAaSGMikUmG5A',
    'https://redfield.podigee.io/183-r-183/embed?context=external',
  ],
  [
    'https://redfield.podigee.io/embed?token=j0d6cKXw8sAaSGMikUmG5A',
    'https://redfield.podigee.io/embed?context=external',
  ],
  ['https://cloudonaut.podigee.io/embed', 'https://cloudonaut.podigee.io/embed?context=external'],
  [
    'https://cloudonaut.podigee.io/72-serverless-and-devops-a-match',
    'https://cloudonaut.podigee.io/72-serverless-and-devops-a-match/embed?context=external',
  ],
  [
    'https://diepresse1848.podigee.io/100-neue-episode?utm_source=feed',
    'https://diepresse1848.podigee.io/100-neue-episode/embed?context=external',
  ],
  [
    'http://cloudonaut.podigee.io/72-serverless-and-devops-a-match/embed?context=external',
    'https://cloudonaut.podigee.io/72-serverless-and-devops-a-match/embed?context=external',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://cloudonaut.podigee.io/72-serverless-and-devops-a-match/embed/',
    'https://cloudonaut.podigee.io/72-serverless-and-devops-a-match/embed?context=external',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://cloudonaut.podigee.io/72-serverless-and-devops-a-match/embed?context=external',
    'https://cloudonaut.podigee.io/72-serverless-and-devops-a-match',
  ],
  [
    'https://alleineistschwer.podigee.io/embed?context=external',
    'https://alleineistschwer.podigee.io/',
  ],
]

describe('podigee', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(podigee, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(podigee.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(podigee, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(podigee.getPageUrl(value)).toBe(expected)
  })

  it('should read no page from the player of a show', () => {
    const value = 'https://cloudonaut.podigee.io/embed?context=external'

    expect(podigee.readPageUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(podigee, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(podigee, [value, expected], true)
    })
  })
})
