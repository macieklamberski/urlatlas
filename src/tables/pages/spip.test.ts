import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { spip } from './spip.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.org/spip.php?article12',
    'article',
    { id: '12', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?rubrique3',
    'section',
    { id: '3', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?mot7&lang=fr',
    'keyword',
    { id: '7', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?auteur4',
    'author',
    { id: '4', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/journal/spip.php?article12',
    'article',
    { id: '12', scheme: 'https', host: 'example.org', base: ['journal'] },
  ],
  [
    'https://example.org/spip.php?page=article&id_article=12',
    'article',
    { id: '12', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?page=rubrique&id_rubrique=3',
    'section',
    { id: '3', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?page=mot&id_mot=7',
    'keyword',
    { id: '7', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?page=auteur&id_auteur=4',
    'author',
    { id: '4', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/article12.html',
    'article',
    { id: '12', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/journal/rubrique3.html',
    'section',
    { id: '3', scheme: 'https', host: 'example.org', base: ['journal'] },
  ],
  ['https://example.org/mot7.html', 'keyword', { id: '7', scheme: 'https', host: 'example.org' }],
  ['https://example.org/auteur4.html', 'author', { id: '4', scheme: 'https', host: 'example.org' }],
  ['https://example.org/', 'home', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/Article2024',
    'home',
    { slug: 'Article2024', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/journal/',
    'home',
    { scheme: 'https', host: 'example.org', base: ['journal'] },
  ],
  [
    'https://example.org/spip.php?page=comments-rss&id_article=12',
    'article',
    { id: '12', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?page=backend&id_rubrique=3',
    'section',
    { id: '3', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?page=backend&id_mot=7',
    'keyword',
    { id: '7', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?page=backend&id_auteur=4',
    'author',
    { id: '4', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/journal/spip.php?page=backend',
    'home',
    { feed: 'backend', base: ['journal'], scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/?page=backend', 'home', { scheme: 'https', host: 'example.org' }],
  ['https://example.org/?page=plan', 'home', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/Some-Title?page=backend',
    'home',
    { slug: 'Some-Title', scheme: 'https', host: 'example.org' },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://example.org/SPIP.php?Article12',
    'article',
    { id: '12', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?page=Article&id_article=25',
    'article',
    { id: '25', scheme: 'https', host: 'example.org' },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.org/spip.php?page=backend', 'https://example.org/spip.php'],
]

describe('spip', () => {
  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expect(spip.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(spip, [value, key, params], false, { isAnyHost: true })
  })

  it('should read an article of letters as no article', () => {
    const value = 'https://example.org/spip.php?page=article&id_article=latest'
    const options = { base: [] }

    expect(spip.readUrl(value, options)).toBeUndefined()
  })

  it('should read a template page of another kind as no object', () => {
    const value = 'https://example.org/spip.php?page=sommaire'
    const options = { base: [] }

    expect(spip.readUrl(value, options)).toBeUndefined()
  })

  it('should read a template URL without an id as no page on any host', () => {
    const value = 'https://example.org/spip.php?page=article'
    const options = { isAnyHost: true }

    expect(spip.readUrl(value, options)).toBeUndefined()
  })

  it('should read the script alone as the home page at the install root', () => {
    const value = 'https://example.org/spip.php'
    const options = { isAnyHost: true }
    const expected = {
      key: 'home',
      values: { scheme: 'https', host: 'example.org' },
    }

    expect(spip.readUrl(value, options)).toEqual(expect.objectContaining(expected))
  })

  it('should read a rewritten URL as the home page at the install root', () => {
    const value = 'https://example.org/Autoupdate-5739'
    const options = { isAnyHost: true }
    const expected = {
      key: 'home',
      values: { slug: 'Autoupdate-5739', scheme: 'https', host: 'example.org' },
    }

    expect(spip.readUrl(value, options)).toEqual(expect.objectContaining(expected))
  })

  it('should read a rewritten URL under a folder as the home page of that folder', () => {
    const value = 'https://example.org/journal/Autoupdate-5739'
    const options = { isAnyHost: true }
    const expected = {
      key: 'home',
      values: {
        slug: 'Autoupdate-5739',
        scheme: 'https',
        host: 'example.org',
        base: ['journal'],
      },
    }

    expect(spip.readUrl(value, options)).toEqual(expect.objectContaining(expected))
  })

  describe('edge spellings', () => {
    it.each(edgeAnyHostPageCases)(
      'should read %s as the %s page on any host',
      (value, key, params) => {
        expectRead(spip, [value, key, params], true, { isAnyHost: true })
      },
    )
  })
})
