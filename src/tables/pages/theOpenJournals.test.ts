import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { theOpenJournals } from './theOpenJournals.js'

const pageCases: Array<PageCase> = [
  [
    'https://joss.theoj.org/papers/by/Ana%20Cruz',
    'author',
    { host: 'joss.theoj.org', author: 'Ana Cruz' },
  ],
  [
    'https://joss.theoj.org/papers/by/Ana%20Cruz.atom',
    'author',
    { host: 'joss.theoj.org', author: 'Ana Cruz' },
  ],
  [
    'https://joss.theoj.org/papers/tagged/astronomy',
    'tag',
    { host: 'joss.theoj.org', tag: 'astronomy' },
  ],
  [
    'https://joss.theoj.org/papers/tagged/astronomy.atom',
    'tag',
    { host: 'joss.theoj.org', tag: 'astronomy' },
  ],
  ['https://joss.theoj.org/papers/in/C++', 'language', { host: 'joss.theoj.org', language: 'C++' }],
  [
    'https://joss.theoj.org/papers/in/C++.atom',
    'language',
    { host: 'joss.theoj.org', language: 'C++' },
  ],
  [
    'https://joss.theoj.org/papers/reviewed_by/@anacruz',
    'reviewer',
    { host: 'joss.theoj.org', reviewer: '@anacruz' },
  ],
  [
    'https://joss.theoj.org/papers/reviewed_by/@anacruz.atom',
    'reviewer',
    { host: 'joss.theoj.org', reviewer: '@anacruz' },
  ],
  [
    'https://joss.theoj.org/papers/edited_by/@anacruz',
    'editor',
    { host: 'joss.theoj.org', editor: '@anacruz' },
  ],
  [
    'https://joss.theoj.org/papers/edited_by/@anacruz.atom',
    'editor',
    { host: 'joss.theoj.org', editor: '@anacruz' },
  ],
  ['https://joss.theoj.org/papers/published', 'published', { host: 'joss.theoj.org' }],
  ['https://joss.theoj.org/papers/published.atom', 'published', { host: 'joss.theoj.org' }],
  ['https://joss.theoj.org/papers/active', 'active', { host: 'joss.theoj.org' }],
  ['https://joss.theoj.org/papers/active.atom', 'active', { host: 'joss.theoj.org' }],
  ['https://joss.theoj.org/papers', 'papers', { host: 'joss.theoj.org' }],
  ['https://jose.theoj.org/papers.atom', 'papers', { host: 'jose.theoj.org' }],
  ['https://jose.theoj.org/', 'journal', { host: 'jose.theoj.org' }],
  ['https://joss.theoj.org/papers/10.21105/joss.00001', 'journal', { host: 'joss.theoj.org' }],
  ['https://joss.theoj.org/about', 'journal', { host: 'joss.theoj.org' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://joss.theoj.org/papers/tagged/astronomy/',
    'tag',
    { host: 'joss.theoj.org', tag: 'astronomy' },
  ],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://joss.theoj.org/papers/tagged/astronomy.atom',
    'https://joss.theoj.org/papers/tagged/astronomy',
  ],
  ['https://joss.theoj.org/papers.atom', 'https://joss.theoj.org/papers'],
]

const refusedPageValues: Array<string> = ['https://astro.theoj.org/', 'https://example.com/papers']

describe('theOpenJournals', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(theOpenJournals, [value, key, params], false)
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(theOpenJournals.getMainUrl(value)).toBe(expected)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(theOpenJournals.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(theOpenJournals, [value, key, params], true)
    })
  })
})
