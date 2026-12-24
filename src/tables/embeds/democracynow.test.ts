import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { democracynow } from './democracynow.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.democracynow.org/embed/story/2014/10/22/in_un_speech_noam_chomsky_blasts',
    'story',
    { year: '2014', month: '10', day: '22', slug: 'in_un_speech_noam_chomsky_blasts' },
  ],
  [
    'https://www.democracynow.org/embed/show/2023/6/27',
    'show',
    { year: '2023', month: '6', day: '27' },
  ],
  [
    'https://www.democracynow.org/embed/headlines/2014/2/19',
    'headlines',
    { year: '2014', month: '2', day: '19' },
  ],
  [
    'https://www.democracynow.org/embed/show/2023/06/27',
    'show',
    { year: '2023', month: '06', day: '27' },
  ],
  [
    'https://www.democracynow.org/2014/10/22/in_un_speech_noam_chomsky_blasts',
    'story',
    { year: '2014', month: '10', day: '22', slug: 'in_un_speech_noam_chomsky_blasts' },
  ],
  ['https://www.democracynow.org/shows/2023/6/27', 'show', { year: '2023', month: '6', day: '27' }],
  [
    'https://www.democracynow.org/2014/2/19/headlines',
    'headlines',
    { year: '2014', month: '2', day: '19' },
  ],
  [
    'https://www.democracynow.org/embed_show_v2/300/2011/5/19/story/manning_marables_new_biography',
    'story',
    { width: '300', year: '2011', month: '5', day: '19', slug: 'manning_marables_new_biography' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://democracynow.org/embed/show/2023/6/27',
    'show',
    { year: '2023', month: '6', day: '27' },
  ],
  [
    'https://www.democracynow.org/EMBED/HEADLINES/2014/2/19',
    'headlines',
    { year: '2014', month: '2', day: '19' },
  ],
  [
    'https://www.democracynow.org/embed/story/2014/10/22/noam_chomsky_at_united_nations_it/',
    'story',
    { year: '2014', month: '10', day: '22', slug: 'noam_chomsky_at_united_nations_it' },
  ],
  [
    'http://www.democracynow.org/EMBED_SHOW_V2/300/2011/5/19/STORY/manning_marables_new_biography',
    'story',
    { width: '300', year: '2011', month: '5', day: '19', slug: 'manning_marables_new_biography' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.democracynow.org/es/embed/show/2023/6/27',
  'https://www.democracynow.org/embed/clip/2014/10/22/in_un_speech_noam_chomsky_blasts',
  'https://www.democracynow.org/embed/show/2023/6',
  'https://www.democracynow.org/embed/story/2014/10/22',
  'https://www.democracynow.org/embed/show/2023/6/27/extra',
  'https://www.democracynow.org/embed/headlines/2014/2/19/extra',
  'https://www.democracynow.org/embed/story/2014/10/22/in_un_speech_noam_chomsky_blasts/extra',
  'https://www.democracynow.org/embed_show_v1/300/2009/4/2/segment/3',
  'https://www.democracynow.org/embed_show_v2/300/2011/5/19/clip/3',
  'https://evil.test/embed/show/2023/6/27',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://www.democracynow.org/embed/story/2014/10/22/in_un_speech_noam_chomsky_blasts',
    'https://www.democracynow.org/embed/story/2014/10/22/in_un_speech_noam_chomsky_blasts',
  ],
  [
    'https://www.democracynow.org/embed/show/2023/6/27?utm_source=feed',
    'https://www.democracynow.org/embed/show/2023/6/27',
  ],
  [
    'http://www.democracynow.org/embed_show_v2/300/2010/6/9/story/scientist_bp_well_could_be_leaking',
    'https://www.democracynow.org/embed/story/2010/6/9/scientist_bp_well_could_be_leaking',
  ],
  [
    'https://www.democracynow.org/2013/11/13/as_new_protest_law_looms_egypt',
    'https://www.democracynow.org/embed/story/2013/11/13/as_new_protest_law_looms_egypt',
  ],
  [
    'https://www.democracynow.org/shows/2023/06/27',
    'https://www.democracynow.org/embed/show/2023/06/27',
  ],
  [
    'https://www.democracynow.org/2023/6/27/headlines',
    'https://www.democracynow.org/embed/headlines/2023/6/27',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.democracynow.org/EMBED/show/2023/6/27',
    'https://www.democracynow.org/embed/show/2023/6/27',
  ],
  [
    'https://democracynow.org/embed/show/2023/06/27',
    'https://www.democracynow.org/embed/show/2023/06/27',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.democracynow.org/embed/show/2023/6/27',
    'https://www.democracynow.org/shows/2023/6/27',
  ],
  [
    'https://www.democracynow.org/embed/headlines/2014/2/19',
    'https://www.democracynow.org/2014/2/19/headlines',
  ],
  [
    'https://www.democracynow.org/embed/story/2014/10/22/in_un_speech_noam_chomsky_blasts',
    'https://www.democracynow.org/2014/10/22/in_un_speech_noam_chomsky_blasts',
  ],
]

describe('democracynow', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(democracynow, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(democracynow.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(democracynow, [value, expected], false)
  })

  it('should build the embed of a story', () => {
    const value = {
      year: '2014',
      month: '10',
      day: '22',
      slug: 'in_un_speech_noam_chomsky_blasts',
    }
    const expected =
      'https://www.democracynow.org/embed/story/2014/10/22/in_un_speech_noam_chomsky_blasts'

    expect(democracynow.buildUrl('story', value)).toBe(expected)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(democracynow.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(democracynow, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(democracynow, [value, expected], true)
    })
  })
})
