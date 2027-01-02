import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { hypothesis } from './hypothesis.js'

const pageCases: Array<PageCase> = [
  ['https://hypothes.is/users/jeremydean', 'user', { username: 'jeremydean', scheme: 'https' }],
  [
    'https://hypothes.is/users/jeremydean?q=tag%3Aannotation',
    'user',
    { username: 'jeremydean', scheme: 'https' },
  ],
  [
    'https://hypothes.is/stream.atom?user=jeremydean',
    'user',
    { username: 'jeremydean', scheme: 'https' },
  ],
  [
    'https://hypothes.is/stream.atom?user=acct:jeremydean@hypothes.is',
    'user',
    { username: 'jeremydean', scheme: 'https' },
  ],
  [
    'https://hypothes.is/stream.rss?user=jeremydean',
    'user',
    { username: 'jeremydean', scheme: 'https' },
  ],
  [
    'https://hypothes.is/stream.rss?user=acct:jeremydean@hypothes.is',
    'user',
    { username: 'jeremydean', scheme: 'https' },
  ],
  ['https://hypothes.is/search?q=tag%3Aannotation', 'tag', { tag: 'annotation', scheme: 'https' }],
  [
    'https://hypothes.is/search?q=tag%3A%27social+annotation%27',
    'tag',
    { tag: 'social annotation', scheme: 'https' },
  ],
  [
    'https://hypothes.is/stream.atom?tags=social+annotation',
    'tag',
    { tag: 'social annotation', scheme: 'https' },
  ],
  [
    "https://hypothes.is/stream.atom?tags='social+annotation'",
    'tag',
    { tag: 'social annotation', scheme: 'https' },
  ],
  ['https://hypothes.is/stream.atom?tag=annotation', 'tag', { tag: 'annotation', scheme: 'https' }],
  [
    'https://hypothes.is/stream.rss?tags=social+annotation',
    'tag',
    { tag: 'social annotation', scheme: 'https' },
  ],
  [
    "https://hypothes.is/stream.rss?tags='social+annotation'",
    'tag',
    { tag: 'social annotation', scheme: 'https' },
  ],
  ['https://hypothes.is/stream.rss?tag=annotation', 'tag', { tag: 'annotation', scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://hypothes.is/users/jeremydean/', 'user', { username: 'jeremydean', scheme: 'https' }],
]

const unreadUrls = [
  'https://hypothes.is/',
  'https://hypothes.is/stream',
  'https://hypothes.is/search?q=annotation',
  'https://hypothes.is/search?q=tag%3Aannotation+reading',
  'https://hypothes.is/groups/wyvYNWpz/baseline-annotations',
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://hypothes.is/stream.atom?user=jeremydean', 'https://hypothes.is/users/jeremydean'],
  [
    'https://hypothes.is/search?q=tag%3Aannotation',
    'https://hypothes.is/search?q=tag:%27annotation%27',
  ],
  [
    'https://hypothes.is/stream.atom?tags=social+annotation',
    'https://hypothes.is/search?q=tag:%27social%20annotation%27',
  ],
]

const edgePageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://hypothes.is/users/JeremyDean', 'https://hypothes.is/users/jeremydean'],
  ['https://hypothes.is/search?q=tag%3AOER', 'https://hypothes.is/search?q=tag:%27oer%27'],
]

describe('hypothesis', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(hypothesis, [value, key, params], false)
    })

    it.each(unreadUrls)('should return undefined for %s', (value) => {
      expect(hypothesis.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(hypothesis, [value, key, params], true)
      })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainUrl(hypothesis, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgePageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainUrl(hypothesis, [value, expected], true)
      })
    })
  })
})
