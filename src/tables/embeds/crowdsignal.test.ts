import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { crowdsignal } from './crowdsignal.js'

const embedCases: Array<EmbedCase> = [
  ['https://poll.fm/17125374/embed', 'poll', { pollId: '17125374' }],
  ['https://poll.fm/63575/embed', 'poll', { pollId: '63575' }],
  ['https://poll.fm/17125374', 'poll', { pollId: '17125374' }],
  [
    'https://secure.polldaddy.com/p/17125374.js',
    'poll',
    { scheme: 'https', host: 'secure.polldaddy.com', pollId: '17125374' },
  ],
  [
    'https://static.polldaddy.com/p/1804433.js',
    'poll',
    { scheme: 'https', host: 'static.polldaddy.com', pollId: '1804433' },
  ],
  [
    'https://polldaddy.com/poll/1804433/',
    'poll',
    { scheme: 'https', host: 'polldaddy.com', pollId: '1804433' },
  ],
  [
    'https://15866845.survey.fm/policies-on-updating-wikipedia-articles?iframe=1',
    'survey',
    { account: '15866845', slug: 'policies-on-updating-wikipedia-articles' },
  ],
  [
    'https://15866845.survey.fm/policies-on-updating-wikipedia-articles',
    'survey',
    { account: '15866845', slug: 'policies-on-updating-wikipedia-articles' },
  ],
  [
    'https://davidthobbs.survey.fm/new-survey',
    'survey',
    { account: 'davidthobbs', slug: 'new-survey' },
  ],
  [
    'https://15866845.crowdsignal.net/policies-on-updating-wikipedia-articles',
    'survey',
    { account: '15866845', slug: 'policies-on-updating-wikipedia-articles' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://poll.fm/17125374/embed/', 'poll', { pollId: '17125374' }],
  [
    'http://www.polldaddy.com/p/63575.js',
    'poll',
    { scheme: 'http', host: 'polldaddy.com', pollId: '63575' },
  ],
  [
    'https://www.polldaddy.com/poll/1804433/',
    'poll',
    { scheme: 'https', host: 'polldaddy.com', pollId: '1804433' },
  ],
  [
    'https://polldaddy.com/poll/1804433',
    'poll',
    { scheme: 'https', host: 'polldaddy.com', pollId: '1804433' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://poll.fm/embed',
  'https://poll.fm/embed/embed',
  'https://poll.fm/about',
  'https://poll.fm/1333a/embed',
  'https://poll.fm/17125374/results',
  'https://poll.fm/17125374/embed/extra',
  'https://poll.fm/x/17125374/embed',
  'https://secure.polldaddy.com/p/embed.js',
  'https://secure.polldaddy.com/p/13332507.jsx',
  'https://secure.polldaddy.com/p/x/p/13332507.js',
  'https://polldaddy.com/poll/1804433/extra',
  'https://polldaddy.com/x/poll/1804433/',
  'http://www.polldaddy.com/poll.swf',
  'https://evil.test/17125374/embed',
  'https://15866845.survey.fm/',
  'https://15866845.survey.fm/policies-on-updating-wikipedia-articles/extra',
  'https://survey.fm/policies-on-updating-wikipedia-articles',
  'https://15866845.survey.fm.evil.test/policies-on-updating-wikipedia-articles',
  'https://evil.test/p/13332507.js',
  'https://crowdsignal.net/policies-on-updating-wikipedia-articles',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://poll.fm/17125374', 'https://poll.fm/17125374/embed'],
  ['https://poll.fm/17125374/embed?utm_source=twitter', 'https://poll.fm/17125374/embed'],
  ['https://poll.fm/15364010/embed?fontsize=medium', 'https://poll.fm/15364010/embed'],
  ['https://secure.polldaddy.com/p/17125374.js', 'https://poll.fm/17125374/embed'],
  ['https://polldaddy.com/poll/1804433/', 'https://poll.fm/1804433/embed'],
  [
    'https://15866845.survey.fm/policies-on-updating-wikipedia-articles',
    'https://15866845.survey.fm/policies-on-updating-wikipedia-articles?iframe=1',
  ],
  [
    'https://15866845.crowdsignal.net/policies-on-updating-wikipedia-articles',
    'https://15866845.survey.fm/policies-on-updating-wikipedia-articles?iframe=1',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://poll.fm/17125374/embed/', 'https://poll.fm/17125374/embed'],
  ['http://www.polldaddy.com/p/63575.js', 'https://poll.fm/63575/embed'],
  [
    'https://15866845.survey.fm/policies-on-updating-wikipedia-articles/?iframe=1',
    'https://15866845.survey.fm/policies-on-updating-wikipedia-articles?iframe=1',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://poll.fm/17125374/embed', 'https://poll.fm/17125374'],
  [
    'https://15866845.survey.fm/policies-on-updating-wikipedia-articles?iframe=1',
    'https://15866845.survey.fm/policies-on-updating-wikipedia-articles',
  ],
]

const embedPageCases: Array<EmbedCase> = [
  [
    'https://15866845.crowdsignal.net/policies-on-updating-wikipedia-articles',
    'survey',
    { account: '15866845', slug: 'policies-on-updating-wikipedia-articles' },
  ],
]

describe('crowdsignal', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(crowdsignal, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(crowdsignal.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(crowdsignal, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(crowdsignal.getPageUrl(value)).toBe(expected)
  })

  it.each(embedPageCases)('should read %s as the page of the %s embed', (value, key, params) => {
    expect(crowdsignal.readPageUrl(value)).toMatchObject({ key, values: params })
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(crowdsignal, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(crowdsignal, [value, expected], true)
    })
  })
})
