import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { twoday } from './twoday.js'

const pageCases: Array<PageCase> = [
  ['https://alice.twoday.net/', 'blog', { blog: 'alice', domain: 'twoday.net', scheme: 'https' }],
  [
    'https://alice.twoday.net/stories/1022710479/',
    'blog',
    { blog: 'alice', domain: 'twoday.net', scheme: 'https' },
  ],
  [
    'https://alice.twoday.net/topics/',
    'blog',
    { blog: 'alice', domain: 'twoday.net', scheme: 'https' },
  ],
  [
    'https://alice.twoday.net/topics/Wo+der+Hase+hinlief/',
    'topic',
    { blog: 'alice', domain: 'twoday.net', topic: 'Wo+der+Hase+hinlief', scheme: 'https' },
  ],
  [
    'https://alice.twoday.net/topics/kreative+einsatzm%C3%B6glichkeiten',
    'topic',
    {
      blog: 'alice',
      domain: 'twoday.net',
      topic: 'kreative+einsatzmöglichkeiten',
      scheme: 'https',
    },
  ],
  [
    'https://alice.twoday.net/topics/.Der+Rest/?start=10',
    'topic',
    { blog: 'alice', domain: 'twoday.net', topic: '.Der+Rest', scheme: 'https' },
  ],
  [
    'http://alice.twoday.net/stories/1022710479/',
    'blog',
    { blog: 'alice', domain: 'twoday.net', scheme: 'http' },
  ],
  [
    'http://alice.twoday.net/topics/Wo+der+Hase+hinlief/',
    'topic',
    { blog: 'alice', domain: 'twoday.net', topic: 'Wo+der+Hase+hinlief', scheme: 'http' },
  ],
  [
    'https://alice.twoday.net/index.rdf',
    'blog',
    { blog: 'alice', domain: 'twoday.net', scheme: 'https' },
  ],
  [
    'https://alice.twoday.net/topics/Wo+der+Hase+hinlief/rss',
    'topic',
    {
      blog: 'alice',
      domain: 'twoday.net',
      topic: 'Wo+der+Hase+hinlief',
      scheme: 'https',
    },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://alice.twoday.net/TOPICS/Fuer+eilige+Leser/',
    'topic',
    { blog: 'alice', domain: 'twoday.net', topic: 'Fuer+eilige+Leser', scheme: 'https' },
  ],
  [
    'https://alice.twoday.net/TOPICS/Wo+der+Hase+hinlief/',
    'topic',
    { blog: 'alice', domain: 'twoday.net', topic: 'Wo+der+Hase+hinlief', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.twoday.net/',
  'https://twoday.net/',
  'https://www.twoday.net/',
  'https://example.com/topics/Wo+der+Hase+hinlief/',
  'https://example.com/',
]

describe('twoday', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(twoday, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(twoday.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://alice.twoday.net/Topics/kreative+einsatzm%C3%B6glichkeiten'
    const page = twoday.readUrl(value)

    expect(page?.key).toBe('topic')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(twoday, [value, key, params], true)
    })
  })
})
