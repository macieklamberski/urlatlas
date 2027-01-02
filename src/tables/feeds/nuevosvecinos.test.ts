import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { nuevosvecinos } from './nuevosvecinos.js'

type NuevosvecinosKey = Parameters<typeof nuevosvecinos.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.nuevosvecinos.com/bsanchinarro/rssforo', { key: 'nuevosvecinos:forum' }],
  ['https://www.nuevosvecinos.com/bsanchinarro/rssactividad', { key: 'nuevosvecinos:activity' }],
  [
    'https://www.nuevosvecinos.com/bsanchinarro/mensajerss/6144664',
    { key: 'nuevosvecinos:thread' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.nuevosvecinos.com/bsanchinarro/RSSForo', { key: 'nuevosvecinos:forum' }],
  [
    'https://www.nuevosvecinos.com/abeliaresidencial/mensajeRSS/5835276',
    { key: 'nuevosvecinos:thread' },
  ],
  ['https://www.nuevosvecinos.com/Bsanchinarro/rssforo', { key: 'nuevosvecinos:forum' }],
  ['https://www.nuevosvecinos.com/bsanchinarro/rssforo/', { key: 'nuevosvecinos:forum' }],
  ['https://nuevosvecinos.com/bsanchinarro/rssforo', { key: 'nuevosvecinos:forum' }],
]

const unclaimedUrls = [
  'https://www.nuevosvecinos.com/bsanchinarro/foro',
  'https://www.nuevosvecinos.com/rssnoticias',
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.nuevosvecinos.com/bsanchinarro/RSSForo',
    'https://www.nuevosvecinos.com/bsanchinarro/rssforo',
  ],
  [
    'https://www.nuevosvecinos.com/abeliaresidencial/mensajeRSS/5835276',
    'https://www.nuevosvecinos.com/abeliaresidencial/mensajerss/5835276',
  ],
  [
    'https://www.nuevosvecinos.com/Bsanchinarro/rssforo',
    'https://www.nuevosvecinos.com/bsanchinarro/rssforo',
  ],
  [
    'https://www.nuevosvecinos.com/bsanchinarro/rssforo/',
    'https://www.nuevosvecinos.com/bsanchinarro/rssforo',
  ],
  [
    'https://nuevosvecinos.com/bsanchinarro/rssforo',
    'https://www.nuevosvecinos.com/bsanchinarro/rssforo',
  ],
]

const feedBuildCases: Array<[NuevosvecinosKey, UrlValues, string]> = [
  ['forum', { community: 'bsanchinarro' }, 'https://www.nuevosvecinos.com/bsanchinarro/rssforo'],
  [
    'activity',
    { community: 'bsanchinarro' },
    'https://www.nuevosvecinos.com/bsanchinarro/rssactividad',
  ],
  [
    'thread',
    { community: 'bsanchinarro', threadId: '6144664' },
    'https://www.nuevosvecinos.com/bsanchinarro/mensajerss/6144664',
  ],
]

describe('nuevosvecinos', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(nuevosvecinos, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(nuevosvecinos.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(nuevosvecinos, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(nuevosvecinos, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(nuevosvecinos.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
