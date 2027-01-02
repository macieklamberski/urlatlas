import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { zesteDeSavoir } from './zesteDeSavoir.js'

const pageCases: Array<PageCase> = [
  ['https://zestedesavoir.com/forums/sujets/tag/python/', 'tag', { tag: 'python' }],
  ['https://zestedesavoir.com/forums/sujet/123/example/', 'topic', { topicId: '123' }],
  ['https://zestedesavoir.com/forums/', 'forums', {}],
  [
    'https://zestedesavoir.com/forums/savoirs/programmation/',
    'forum',
    { category: 'savoirs', forum: 'programmation' },
  ],
  ['https://zestedesavoir.com/bibliotheque/?type=article', 'articles', {}],
  ['https://zestedesavoir.com/bibliotheque/?type=tutorial', 'tutorials', {}],
  ['https://zestedesavoir.com/articles/', 'articles', {}],
  ['https://zestedesavoir.com/tutoriels/', 'tutorials', {}],
  ['https://zestedesavoir.com/billets/', 'opinions', {}],
  ['https://zestedesavoir.com/articles/123/example/', 'articles', { contentId: '123' }],
  ['https://zestedesavoir.com/tutoriels/123/example/', 'tutorials', { contentId: '123' }],
  ['https://zestedesavoir.com/billets/123/example/', 'opinions', { contentId: '123' }],
  ['https://zestedesavoir.com/', 'site', {}],
  ['https://zestedesavoir.com/bibliotheque/', 'site', {}],
  ['https://zestedesavoir.com/bibliotheque/?type=', 'site', { type: '' }],
  [
    'https://zestedesavoir.com/bibliotheque/informatique/?type=article',
    'site',
    { type: 'article' },
  ],
  ['https://zestedesavoir.com/bibliotheque/?type=opinion', 'site', { type: 'opinion' }],
  ['https://zestedesavoir.com/forums/flux/sujets/rss/', 'forums', {}],
  ['https://zestedesavoir.com/forums/flux/sujets/atom/', 'forums', {}],
  ['https://zestedesavoir.com/forums/flux/messages/rss/', 'forums', {}],
  ['https://zestedesavoir.com/forums/flux/messages/atom/', 'forums', {}],
  ['https://zestedesavoir.com/articles/flux/rss/', 'articles', {}],
  ['https://zestedesavoir.com/articles/flux/atom/', 'articles', {}],
  ['https://zestedesavoir.com/tutoriels/flux/rss/', 'tutorials', {}],
  ['https://zestedesavoir.com/tutoriels/flux/atom/', 'tutorials', {}],
  ['https://zestedesavoir.com/billets/flux/rss/', 'opinions', {}],
  ['https://zestedesavoir.com/billets/flux/atom/', 'opinions', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.zestedesavoir.com/billets/', 'opinions', {}],
  ['https://zestedesavoir.com/forums/sujets/tag/python', 'tag', { tag: 'python' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://zestedesavoir.com/forums/flux/sujets/rss/?tag=48', 'https://zestedesavoir.com/forums/'],
  ['https://zestedesavoir.com/billets/flux/atom/', 'https://zestedesavoir.com/billets/'],
  ['https://zestedesavoir.com/articles/', 'https://zestedesavoir.com/bibliotheque/?type=article'],
  [
    'https://zestedesavoir.com/tutoriels/flux/rss/',
    'https://zestedesavoir.com/bibliotheque/?type=tutorial',
  ],
  ['https://zestedesavoir.com/bibliotheque/?tag=python', 'https://zestedesavoir.com/'],
]

const refusedPageValues: Array<string> = [
  'https://zestedesavoir.com/articles/example/',
  'https://zestedesavoir.com/membres/',
  'https://example.com/articles/',
]

describe('zesteDeSavoir', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(zesteDeSavoir, [value, key, params], false)
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(zesteDeSavoir.getMainUrl(value)).toBe(expected)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(zesteDeSavoir.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(zesteDeSavoir, [value, key, params], true)
    })
  })
})
