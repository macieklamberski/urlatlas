import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { mathnet } from './mathnet.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.mathnet.ru/eng/rm',
    'https://www.mathnet.ru/php/journal.phtml?jrnid=rm&option_lang=eng',
  ],
  ['https://www.mathnet.ru/rm', 'https://www.mathnet.ru/php/journal.phtml?jrnid=rm'],
  [
    'https://www.mathnet.ru/php/archive.phtml?jrnid=rm&wshow=contents&option_lang=eng',
    'https://www.mathnet.ru/php/journal.phtml?jrnid=rm&option_lang=eng',
  ],
  [
    'https://www.mathnet.ru/php/conference.phtml?confid=1885&option_lang=rus',
    'https://www.mathnet.ru/php/conference.phtml?option_lang=rus',
  ],
  ['https://www.mathnet.ru/eng', 'https://www.mathnet.ru/'],
]

const pageCases: Array<PageCase> = [
  [
    'https://www.mathnet.ru/php/journal.phtml?jrnid=rm&option_lang=eng',
    'journal',
    { journal: 'rm', option_lang: 'eng', scheme: 'https' },
  ],
  [
    'https://www.mathnet.ru/php/journal.phtml?jrnid=rm',
    'journal',
    { journal: 'rm', scheme: 'https' },
  ],
  [
    'https://www.mathnet.ru/php/archive.phtml?jrnid=rm&option_lang=eng',
    'journal',
    { journal: 'rm', option_lang: 'eng', scheme: 'https' },
  ],
  [
    'https://www.mathnet.ru/php/archive.phtml?jrnid=rm',
    'journal',
    { journal: 'rm', scheme: 'https' },
  ],
  [
    'https://www.mathnet.ru/php/contents.phtml?jrnid=rm&option_lang=eng',
    'journal',
    { journal: 'rm', option_lang: 'eng', scheme: 'https' },
  ],
  [
    'https://www.mathnet.ru/php/contents.phtml?jrnid=rm',
    'journal',
    { journal: 'rm', scheme: 'https' },
  ],
  [
    'https://www.mathnet.ru/php/currentissue.phtml?jrnid=rm&option_lang=eng',
    'journal',
    { journal: 'rm', option_lang: 'eng', scheme: 'https' },
  ],
  [
    'https://www.mathnet.ru/php/currentissue.phtml?jrnid=rm',
    'journal',
    { journal: 'rm', scheme: 'https' },
  ],
  [
    'https://www.mathnet.ru/rss/rssLastIssue.phtml?jrnid=rm&option_lang=eng',
    'journal',
    { journal: 'rm', option_lang: 'eng', scheme: 'https' },
  ],
  [
    'https://www.mathnet.ru/rss/rssLastIssue.phtml?jrnid=rm',
    'journal',
    { journal: 'rm', scheme: 'https' },
  ],
  [
    'https://www.mathnet.ru/rss/rssRecentIssues.phtml?jrnid=rm&option_lang=eng',
    'journal',
    { journal: 'rm', option_lang: 'eng', scheme: 'https' },
  ],
  [
    'https://www.mathnet.ru/rss/rssRecentIssues.phtml?jrnid=rm',
    'journal',
    { journal: 'rm', scheme: 'https' },
  ],
  [
    'https://www.mathnet.ru/eng/rm',
    'journal',
    { option_lang: 'eng', journal: 'rm', scheme: 'https' },
  ],
  ['https://www.mathnet.ru/rm', 'journal', { journal: 'rm', scheme: 'https' }],
  [
    'https://www.mathnet.ru/php/archive.phtml?jrnid=rm&wshow=issue&year=2026&volume=81&issue=1&option_lang=eng',
    'journal',
    { journal: 'rm', option_lang: 'eng', scheme: 'https' },
  ],
  [
    'https://www.mathnet.ru/php/conference.phtml?option_lang=eng',
    'conferences',
    { option_lang: 'eng', scheme: 'https' },
  ],
  ['https://www.mathnet.ru/php/conference.phtml', 'conferences', { scheme: 'https' }],
  [
    'https://www.mathnet.ru/rss/rssConference.phtml?option_lang=eng',
    'conferences',
    { option_lang: 'eng', scheme: 'https' },
  ],
  ['https://www.mathnet.ru/rss/rssConference.phtml', 'conferences', { scheme: 'https' }],
  [
    'https://www.mathnet.ru/php/seminars.phtml?option_lang=eng',
    'seminars',
    { option_lang: 'eng', scheme: 'https' },
  ],
  ['https://www.mathnet.ru/php/seminars.phtml', 'seminars', { scheme: 'https' }],
  [
    'https://www.mathnet.ru/rss/rssSeminars.phtml?option_lang=eng',
    'seminars',
    { option_lang: 'eng', scheme: 'https' },
  ],
  ['https://www.mathnet.ru/rss/rssSeminars.phtml', 'seminars', { scheme: 'https' }],
  [
    'https://www.mathnet.ru/php/presentation.phtml?option_lang=eng',
    'videos',
    { option_lang: 'eng', scheme: 'https' },
  ],
  ['https://www.mathnet.ru/php/presentation.phtml', 'videos', { scheme: 'https' }],
  [
    'https://www.mathnet.ru/rss/rssVideolibrary.phtml?option_lang=eng',
    'videos',
    { option_lang: 'eng', scheme: 'https' },
  ],
  ['https://www.mathnet.ru/rss/rssVideolibrary.phtml', 'videos', { scheme: 'https' }],
  [
    'https://www.mathnet.ru/index.phtml?option_lang=eng',
    'home',
    { option_lang: 'eng', scheme: 'https' },
  ],
  ['https://www.mathnet.ru/index.phtml', 'home', { scheme: 'https' }],
  [
    'https://www.mathnet.ru/rss/rssRecentIssues.phtml?option_lang=eng',
    'home',
    { option_lang: 'eng', scheme: 'https' },
  ],
  ['https://www.mathnet.ru/rss/rssRecentIssues.phtml', 'home', { scheme: 'https' }],
  ['https://www.mathnet.ru/?option_lang=eng', 'home', { option_lang: 'eng', scheme: 'https' }],
  ['https://www.mathnet.ru/', 'home', { scheme: 'https' }],
  ['https://www.mathnet.ru/eng', 'home', { scheme: 'https' }],
  ['https://www.mathnet.ru/rus', 'home', { scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.mathnet.ru/index.phtml/?option_lang=rus',
    'home',
    { option_lang: 'rus', scheme: 'https' },
  ],
  ['https://mathnet.ru/rm', 'journal', { journal: 'rm', scheme: 'https' }],
]

describe('mathnet', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(mathnet, [value, key, params], false)
  })

  it('should return undefined for a person', () => {
    const value = 'https://www.mathnet.ru/person11916'

    expect(mathnet.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a path with no language', () => {
    const value = 'https://www.mathnet.ru/links/abcd'

    expect(mathnet.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a talk in English', () => {
    const value = 'https://www.mathnet.ru/eng/present53037'

    expect(mathnet.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(mathnet, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(mathnet.getMainUrl(value)).toBe(expected)
  })
})
