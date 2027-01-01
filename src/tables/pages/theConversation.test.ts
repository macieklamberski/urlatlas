import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { theConversation } from './theConversation.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://theconversation.com/institutions/baylor-university-1084/partners',
    'https://theconversation.com/institutions/baylor-university-1084',
  ],
  [
    'https://theconversation.com/profiles/adam-kucharski-92561/articles',
    'https://theconversation.com/profiles/adam-kucharski-92561',
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://theconversation.com/us/technology/articles',
    'section',
    { region: 'us', section: 'technology', scheme: 'https' },
  ],
  ['https://theconversation.com/topics/15m-1653', 'topic', { topic: '15m-1653', scheme: 'https' }],
  [
    'https://theconversation.com/topics/15m-1653/articles.atom',
    'topic',
    { topic: '15m-1653', scheme: 'https' },
  ],
  [
    'https://theconversation.com/us/topics/15m-1653',
    'topic',
    { region: 'us', topic: '15m-1653', scheme: 'https' },
  ],
  [
    'https://theconversation.com/us/topics/15m-1653/articles.atom',
    'topic',
    { region: 'us', topic: '15m-1653', scheme: 'https' },
  ],
  [
    'https://theconversation.com/institutions/baylor-university-1084',
    'institution',
    { institution: 'baylor-university-1084', scheme: 'https' },
  ],
  [
    'https://theconversation.com/institutions/baylor-university-1084/articles.atom',
    'institution',
    { institution: 'baylor-university-1084', scheme: 'https' },
  ],
  [
    'https://theconversation.com/profiles/adam-kucharski-92561',
    'author',
    { author: 'adam-kucharski-92561', scheme: 'https' },
  ],
  [
    'https://theconversation.com/profiles/adam-kucharski-92561/articles.atom',
    'author',
    { author: 'adam-kucharski-92561', scheme: 'https' },
  ],
  [
    'https://theconversation.com/profiles/adam-kucharski-92561/articles',
    'author',
    { author: 'adam-kucharski-92561', scheme: 'https' },
  ],
  [
    'https://theconversation.com/institutions/baylor-university-1084/partners',
    'institution',
    { institution: 'baylor-university-1084', scheme: 'https' },
  ],
  [
    'https://theconversation.com/columns/adam-kucharski-92561',
    'column',
    { column: 'adam-kucharski-92561', scheme: 'https' },
  ],
  [
    'https://theconversation.com/columns/adam-kucharski-92561.atom',
    'column',
    { column: 'adam-kucharski-92561', scheme: 'https' },
  ],
  [
    'https://theconversation.com/why-cats-purr-123456',
    'article',
    { article: 'why-cats-purr-123456', scheme: 'https' },
  ],
  ['https://theconversation.com/us', 'region', { region: 'us', scheme: 'https' }],
  ['https://theconversation.com/us/feeds', 'region', { region: 'us', scheme: 'https' }],
  ['https://theconversation.com/us/articles.atom', 'region', { region: 'us', scheme: 'https' }],
  ['https://theconversation.com/us/home-page.atom', 'region', { region: 'us', scheme: 'https' }],
  [
    'https://theconversation.com/us/technology',
    'section',
    { region: 'us', section: 'technology', scheme: 'https' },
  ],
  [
    'https://theconversation.com/us/technology/articles.atom',
    'section',
    { region: 'us', section: 'technology', scheme: 'https' },
  ],
  [
    'https://theconversation.com/us/technology/news.atom',
    'section',
    { region: 'us', section: 'technology', scheme: 'https' },
  ],
  ['https://theconversation.com/', 'home', { scheme: 'https' }],
  ['https://theconversation.com/articles.atom', 'home', { scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://theconversation.com/us/', 'region', { region: 'us', scheme: 'https' }],
  ['https://theconversation.com/Topics/15m-1653', 'topic', { topic: '15m-1653', scheme: 'https' }],
]

describe('theConversation', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(theConversation, [value, key, params], false)
  })

  it('should return undefined for a host of another site', () => {
    const value = 'https://example.com/us/technology'

    expect(theConversation.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(theConversation, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(theConversation.getMainUrl(value)).toBe(expected)
  })
})
