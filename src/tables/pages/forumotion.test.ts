import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { forumotion } from './forumotion.js'

const pageCases: Array<PageCase> = [
  [
    'https://alice.forumotion.com/f104-the-nexus',
    'forum',
    {
      host: 'alice.forumotion.com',
      forumId: '104',
      slug: 'the-nexus',
      scheme: 'https',
    },
  ],
  [
    'https://alice.forumotion.com/f104p20-the-nexus',
    'forum',
    {
      host: 'alice.forumotion.com',
      forumId: '104',
      page: '20',
      slug: 'the-nexus',
      scheme: 'https',
    },
  ],
  [
    'https://alice.forumotion.com/t550-i-have-returned',
    'topic',
    {
      host: 'alice.forumotion.com',
      topicId: '550',
      slug: 'i-have-returned',
      scheme: 'https',
    },
  ],
  [
    'https://alice.forumotion.com/f99999-zzqq',
    'forum',
    {
      host: 'alice.forumotion.com',
      forumId: '99999',
      slug: 'zzqq',
      scheme: 'https',
    },
  ],
  [
    'https://alice.forumotion.com/c6-frontdesk',
    'board',
    { host: 'alice.forumotion.com', scheme: 'https' },
  ],
  ['https://alice.forumotion.com/', 'board', { host: 'alice.forumotion.com', scheme: 'https' }],
  [
    'https://example.forumotion.com/rss?f=12&type=atom',
    'board',
    { host: 'example.forumotion.com', scheme: 'https' },
  ],
  [
    'https://example.forumactif.fr/rss?f=12&type=atom',
    'board',
    { host: 'example.forumactif.fr', scheme: 'https' },
  ],
  [
    'https://forumfa.forumfa.net/t157-%D9%8A%D9%86%D9%88%D8%AA%D9%87-%D9%83%D9%8A%D9%88%D8%AA%D9%87',
    'topic',
    { host: 'forumfa.forumfa.net', topicId: '157', slug: 'ينوته-كيوته', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.forumotion.com/', 'platform', { domain: 'forumotion.com', scheme: 'https' }],
]

const refusedPageValues: Array<string> = ['https://www.example.com/']

const rootPageCases: Array<PageCase> = [
  [
    'https://alice.forumotion.com/f104-the-nexus',
    'forum',
    { forumId: '104', slug: 'the-nexus', scheme: 'https', host: 'alice.forumotion.com' },
  ],
  [
    'https://alice.forumotion.com/f104p20-the-nexus',
    'forum',
    {
      forumId: '104',
      page: '20',
      slug: 'the-nexus',
      scheme: 'https',
      host: 'alice.forumotion.com',
    },
  ],
  [
    'https://alice.forumotion.com/t550-i-have-returned',
    'topic',
    { topicId: '550', slug: 'i-have-returned', scheme: 'https', host: 'alice.forumotion.com' },
  ],
  [
    'https://alice.forumotion.com/f99999-zzqq',
    'forum',
    { forumId: '99999', slug: 'zzqq', scheme: 'https', host: 'alice.forumotion.com' },
  ],
]

describe('forumotion', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(forumotion, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(forumotion.readUrl(value)).toBeUndefined()
  })

  it.each(rootPageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(forumotion, [value, key, params], false, { base: [] })
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://alice.forumotion.com/F104-the-nexus'
    const page = forumotion.readUrl(value)

    expect(page?.key).toBe('forum')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(forumotion, [value, key, params], true)
    })
  })
})
