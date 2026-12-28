import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { tender } from './tender.js'

const pageCases: Array<PageCase> = [
  [
    'https://scrivener.tenderapp.com/help/discussions/scrivener-3-beta/896-translation-feedback',
    'discussion',
    {
      scheme: 'https',
      host: 'scrivener.tenderapp.com',
      category: 'scrivener-3-beta',
      discussion: '896-translation-feedback',
    },
  ],
  [
    'https://alice.tenderapp.com/',
    'site',
    { site: 'alice', domain: 'tenderapp.com', scheme: 'https' },
  ],
  [
    'https://alice.tenderapp.com/discussions/questions/123-printing',
    'discussion',
    {
      category: 'questions',
      discussion: '123-printing',
      scheme: 'https',
      host: 'alice.tenderapp.com',
    },
  ],
  [
    'https://alice.tenderapp.com/discussions/questions/new',
    'site',
    { site: 'alice', domain: 'tenderapp.com', scheme: 'https' },
  ],
  [
    'https://alice.tenderapp.com/discussions/questions/123-printing/edit',
    'site',
    { site: 'alice', domain: 'tenderapp.com', scheme: 'https' },
  ],
  ['https://alice.tenderapp.com/help/kb', 'help', { scheme: 'https', host: 'alice.tenderapp.com' }],
  ['https://tenderapp.com/', 'platform', { scheme: 'https', host: 'tenderapp.com' }],
  ['https://www.tenderapp.com/', 'platform', { scheme: 'https', host: 'www.tenderapp.com' }],
  [
    'https://help.alice.tenderapp.com/',
    'platform',
    { scheme: 'https', host: 'help.alice.tenderapp.com' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://alice.tenderapp.com/Discussions/questions/123-printing/',
    'discussion',
    {
      category: 'questions',
      discussion: '123-printing',
      scheme: 'https',
      host: 'alice.tenderapp.com',
    },
  ],
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://support.example.com/discussions/questions/123-printing',
    'discussion',
    {
      category: 'questions',
      discussion: '123-printing',
      scheme: 'https',
      host: 'support.example.com',
    },
  ],
  [
    'https://support.example.com/help/kb/a',
    'help',
    { scheme: 'https', host: 'support.example.com' },
  ],
]

const feedPageCases: Array<PageCase> = [
  [
    'https://alice.tenderapp.com/discussions/questions/123-printing.atom',
    'discussion',
    {
      host: 'alice.tenderapp.com',
      category: 'questions',
      discussion: '123-printing',
      scheme: 'https',
    },
  ],
  [
    'https://alice.tenderapp.com/discussions/questions/123-printing.atom?discussion_id=123-printing',
    'discussion',
    {
      host: 'alice.tenderapp.com',
      category: 'questions',
      discussion: '123-printing',
      scheme: 'https',
    },
  ],
  [
    'https://alice.tenderapp.com/help/discussions/questions/123-printing.atom',
    'discussion',
    {
      host: 'alice.tenderapp.com',
      category: 'questions',
      discussion: '123-printing',
      scheme: 'https',
    },
  ],
  [
    'https://alice.tenderapp.com/help/discussions/questions/123-printing.atom?discussion_id=123-printing',
    'discussion',
    {
      host: 'alice.tenderapp.com',
      category: 'questions',
      discussion: '123-printing',
      scheme: 'https',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://alice.tenderapp.com/discussions/questions/123-printing.atom',
    'https://alice.tenderapp.com/discussions/questions/123-printing',
  ],
  [
    'https://alice.tenderapp.com/discussions/questions/123-printing.atom?discussion_id=123-printing',
    'https://alice.tenderapp.com/discussions/questions/123-printing',
  ],
  [
    'https://alice.tenderapp.com/help/discussions/questions/123-printing.atom',
    'https://alice.tenderapp.com/help/discussions/questions/123-printing',
  ],
  [
    'https://alice.tenderapp.com/help/discussions/questions/123-printing.atom?discussion_id=123-printing',
    'https://alice.tenderapp.com/help/discussions/questions/123-printing',
  ],
]

describe('tender', () => {
  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(tender, [value, key, params], false)
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(tender, [value, expected], false)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(tender, [value, key, params], false)
  })

  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(tender, [value, key, params], false, { isAnyHost: true })
  })

  it('should read a discussion under the root a settings script names', () => {
    const value = 'https://support.example.com/help/discussions/questions/123-printing'
    const options = { base: '/help' }
    const expected = {
      category: 'questions',
      discussion: '123-printing',
      scheme: 'https',
      host: 'support.example.com',
      base: ['help'],
    }
    const page = tender.readUrl(value, options)

    expect(page?.values).toEqual(expected)
  })

  it('should return undefined for a page of a custom domain outside /help', () => {
    const value = 'https://support.example.com/kb'
    const options = { isAnyHost: true }

    expect(tender.readUrl(value, options)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(tender, [value, key, params], true)
    })
  })

  it('should refuse a long run of digits before an encoded slash without slowing down', () => {
    const value = `https://example.com/discussions/problems/${'0'.repeat(200_000)}%2F`
    const options = { isAnyHost: true }

    expect(tender.readUrl(value, options)).toBeUndefined()
  })
})
