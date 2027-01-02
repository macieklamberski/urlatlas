import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { presseportal } from './presseportal.js'

type PresseportalKey = Parameters<typeof presseportal.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.presseportal.de/rss/pm_51593.rss2', { key: 'presseportal:newsroom' }],
  ['https://www.presseportal.de/rss/pm_51593.rss2?langid=2', { key: 'presseportal:newsroom' }],
  ['https://www.presseportal.de/rss/pm_51593.rss', { key: 'presseportal:newsroom' }],
  ['https://www.presseportal.de/en/rss/pm_51593.rss2', { key: 'presseportal:newsroom' }],
  ['https://www.presseportal.ch/de/rss/pm_100008085.rss', { key: 'presseportal:newsroom' }],
  ['https://www.presseportal.ch/de/rss/pm_100008085.rss2', { key: 'presseportal:newsroom' }],
  ['https://www.presseportal.de/rss/dienststelle_6313.rss2', { key: 'presseportal:office' }],
  ['https://www.presseportal.de/rss/dst_6313.rss2', { key: 'presseportal:office' }],
  ['https://www.presseportal.de/rss/dienststelle_6313.rss', { key: 'presseportal:office' }],
  ['https://www.presseportal.de/rss/dst_6313.rss', { key: 'presseportal:office' }],
  ['https://www.presseportal.de/rss/st/YouTube.rss2', { key: 'presseportal:topic' }],
  ['https://www.presseportal.de/rss/st/YouTube.rss', { key: 'presseportal:topic' }],
  ['https://www.presseportal.de/en/rss/st/YouTube.rss2', { key: 'presseportal:topic' }],
  ['https://www.presseportal.de/en/rss/st/YouTube.rss', { key: 'presseportal:topic' }],
  ['https://www.presseportal.de/rss/r/Hamburg.rss2', { key: 'presseportal:region' }],
  ['https://www.presseportal.ch/fr/rss/r/Berne.rss2', { key: 'presseportal:region' }],
  ['https://www.presseportal.de/rss/r/Hamburg.rss', { key: 'presseportal:region' }],
  ['https://www.presseportal.de/en/rss/r/Hamburg.rss', { key: 'presseportal:region' }],
  ['https://www.presseportal.de/rss/pressemappe_51593.rss2', { key: 'presseportal:newsroom' }],
  [
    'https://www.presseportal.ch/de/rss/pressemappe_100008085.rss2',
    { key: 'presseportal:newsroom' },
  ],
  ['https://www.presseportal.de/rss/polizei.rss', { key: 'presseportal:police' }],
  ['https://www.presseportal.de/rss/presseportal.rss2', { key: 'presseportal:site' }],
  ['https://www.presseportal.de/rss/presseportal.rss', { key: 'presseportal:site' }],
  ['https://www.presseportal.ch/fr/rss/presseportal.rss2', { key: 'presseportal:site' }],
  ['https://www.presseportal.ch/fr/rss/presseportal.rss', { key: 'presseportal:site' }],
  ['https://www.presseportal.de/rss/polizei/r/Aalen.rss2', { key: 'presseportal:police-region' }],
  ['https://www.presseportal.de/rss/polizei/laender/2.rss2', { key: 'presseportal:police-state' }],
  ['https://www.presseportal.de/rss/polizei/typ/3.rss2', { key: 'presseportal:police-service' }],
  ['https://www.presseportal.de/rss/polizei.rss2', { key: 'presseportal:police' }],
  ['https://www.presseportal.de/rss/politik.rss2', { key: 'presseportal:category' }],
  ['https://www.presseportal.de/rss/politik.rss', { key: 'presseportal:category' }],
  [
    'https://www.presseportal.ch/fr/rss/construction-immobiliere.rss2',
    { key: 'presseportal:category' },
  ],
  ['https://www.presseportal.ch/fr/rss/politique.rss', { key: 'presseportal:category' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://presseportal.de/rss/pm_51593.rss2', { key: 'presseportal:newsroom' }],
  [
    'https://www.presseportal.ch/de/rss/pm_100008085.rss2/?langid=1',
    { key: 'presseportal:newsroom' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.presseportal.de/rss/pm_51593.rss2?langid=1',
    'https://www.presseportal.de/rss/pm_51593.rss2',
  ],
  [
    'https://www.presseportal.de/rss/dienststelle_6313.rss2?langid=1',
    'https://www.presseportal.de/rss/dienststelle_6313.rss2',
  ],
  [
    'https://www.presseportal.de/rss/st/YouTube.rss2?langid=1',
    'https://www.presseportal.de/rss/st/YouTube.rss2',
  ],
  [
    'https://www.presseportal.de/rss/r/Hamburg.rss2?langid=1',
    'https://www.presseportal.de/rss/r/Hamburg.rss2',
  ],
  [
    'https://www.presseportal.de/rss/presseportal.rss2?langid=1',
    'https://www.presseportal.de/rss/presseportal.rss2',
  ],
  [
    'https://www.presseportal.de/rss/polizei/r/Aalen.rss2?langid=1',
    'https://www.presseportal.de/rss/polizei/r/Aalen.rss2',
  ],
  [
    'https://www.presseportal.de/rss/polizei/laender/2.rss2?langid=1',
    'https://www.presseportal.de/rss/polizei/laender/2.rss2',
  ],
  [
    'https://www.presseportal.de/rss/polizei/typ/3.rss2?langid=1',
    'https://www.presseportal.de/rss/polizei/typ/3.rss2',
  ],
  [
    'https://www.presseportal.de/rss/polizei.rss2?langid=1',
    'https://www.presseportal.de/rss/polizei.rss2',
  ],
  [
    'https://www.presseportal.de/rss/politik.rss2?langid=1',
    'https://www.presseportal.de/rss/politik.rss2',
  ],
  [
    'https://www.presseportal.de/en/rss/pm_51593.rss2?langid=2',
    'https://www.presseportal.de/en/rss/pm_51593.rss2',
  ],
  [
    'https://www.presseportal.de/en/rss/pm_51593.rss2?langid=1',
    'https://www.presseportal.de/en/rss/pm_51593.rss2?langid=1',
  ],
  [
    'https://www.presseportal.de/rss/pm_51593.rss2?langid=2',
    'https://www.presseportal.de/rss/pm_51593.rss2?langid=2',
  ],
  [
    'https://www.presseportal.ch/fr/rss/pm_100008085.rss2?langid=3',
    'https://www.presseportal.ch/fr/rss/pm_100008085.rss2',
  ],
  [
    'https://www.presseportal.ch/fr/rss/pm_100008085.rss2?langid=1',
    'https://www.presseportal.ch/fr/rss/pm_100008085.rss2?langid=1',
  ],
  [
    'https://www.presseportal.ch/de/rss/pm_100008085.rss2?langid=1',
    'https://www.presseportal.ch/de/rss/pm_100008085.rss2',
  ],
  ['https://www.presseportal.de/rss/pm_51593.rss', 'https://www.presseportal.de/rss/pm_51593.rss2'],
  [
    'https://www.presseportal.de/rss/dst_6313.rss2',
    'https://www.presseportal.de/rss/dienststelle_6313.rss2',
  ],
  [
    'https://www.presseportal.de/rss/presseportal.rss2?id=3',
    'https://www.presseportal.de/rss/presseportal.rss2',
  ],
  [
    'https://www.presseportal.ch/rss/pm_100008085.rss2',
    'https://www.presseportal.ch/de/rss/pm_100008085.rss2',
  ],
  [
    'https://www.presseportal.ch/de/rss/pm_100008085.rss2',
    'https://www.presseportal.ch/de/rss/pm_100008085.rss2',
  ],
  [
    'https://www.presseportal.ch/rss/pm_100008085.rss2?langid=3',
    'https://www.presseportal.ch/de/rss/pm_100008085.rss2?langid=3',
  ],
  [
    'https://www.presseportal.de/rss/pressemappe_51593.rss2',
    'https://www.presseportal.de/rss/pm_51593.rss2',
  ],
  [
    'https://www.presseportal.de/rss/r/Hamburg.rss',
    'https://www.presseportal.de/rss/r/Hamburg.rss2',
  ],
  ['https://www.presseportal.de/rss/polizei.rss', 'https://www.presseportal.de/rss/polizei.rss2'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.presseportal.ch/de/rss/pm_100008085.rss2/?langid=1',
    'https://www.presseportal.ch/de/rss/pm_100008085.rss2',
  ],
  [
    'http://presseportal.de/rss/pm_51593.rss2?langid=1',
    'http://www.presseportal.de/rss/pm_51593.rss2',
  ],
  ['https://presseportal.ch/rss/r/Bern.rss2', 'https://www.presseportal.ch/de/rss/r/Bern.rss2'],
  [
    'https://presseportal.ch/fr/rss/r/Berne.rss2',
    'https://www.presseportal.ch/fr/rss/r/Berne.rss2',
  ],
]

const feedBuildCases: Array<[PresseportalKey, UrlValues, string]> = [
  ['newsroom', { newsroomId: '51593' }, 'https://www.presseportal.de/rss/pm_51593.rss2'],
  [
    'newsroom',
    { newsroomId: '51593', language: 'en' },
    'https://www.presseportal.de/en/rss/pm_51593.rss2',
  ],
  [
    'newsroom',
    { newsroomId: '51593', langid: '2' },
    'https://www.presseportal.de/rss/pm_51593.rss2?langid=2',
  ],
  [
    'newsroom',
    { newsroomId: '51593', language: 'en', langid: '2' },
    'https://www.presseportal.de/en/rss/pm_51593.rss2',
  ],
  [
    'newsroom',
    { host: 'www.presseportal.ch', language: 'de', newsroomId: '100008085' },
    'https://www.presseportal.ch/de/rss/pm_100008085.rss2',
  ],
  ['office', { officeId: '6313' }, 'https://www.presseportal.de/rss/dienststelle_6313.rss2'],
  ['topic', { topic: 'YouTube' }, 'https://www.presseportal.de/rss/st/YouTube.rss2'],
  [
    'topic',
    { topic: 'YouTube', language: 'en' },
    'https://www.presseportal.de/en/rss/st/YouTube.rss2',
  ],
  ['region', { region: 'Hamburg' }, 'https://www.presseportal.de/rss/r/Hamburg.rss2'],
  [
    'region',
    { host: 'www.presseportal.ch', region: 'Bern' },
    'https://www.presseportal.ch/de/rss/r/Bern.rss2',
  ],
  [
    'region',
    { region: 'Frankfurt am Main', language: 'en' },
    'https://www.presseportal.de/en/rss/r/Frankfurt%20am%20Main.rss2',
  ],
  ['site', {}, 'https://www.presseportal.de/rss/presseportal.rss2'],
  [
    'site',
    { host: 'presseportal.ch', language: 'fr' },
    'https://www.presseportal.ch/fr/rss/presseportal.rss2',
  ],
  ['police-region', { region: 'Aalen' }, 'https://www.presseportal.de/rss/polizei/r/Aalen.rss2'],
  ['police-state', { state: 'bayern' }, 'https://www.presseportal.de/rss/polizei/laender/2.rss2'],
  ['police-state', { state: '2' }, 'https://www.presseportal.de/rss/polizei/laender/2.rss2'],
  [
    'police-service',
    { service: 'feuerwehr' },
    'https://www.presseportal.de/rss/polizei/typ/3.rss2',
  ],
  ['police', {}, 'https://www.presseportal.de/rss/polizei.rss2'],
  ['category', { category: 'politik' }, 'https://www.presseportal.de/rss/politik.rss2'],
  [
    'category',
    { host: 'www.presseportal.ch', language: 'fr', category: 'politique' },
    'https://www.presseportal.ch/fr/rss/politique.rss2',
  ],
]

describe('presseportal', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(presseportal, [value, expected], false)
    })

    it('should return undefined for a search', () => {
      const value = 'https://www.presseportal.de/rss/rss2_vts.htx?q=altenpflege&langid=1'

      expect(presseportal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a state with no number', () => {
      const value = 'https://www.presseportal.de/rss/polizei/laender/bayern.rss2'

      expect(presseportal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a service with no number', () => {
      const value = 'https://www.presseportal.de/rss/polizei/typ/feuerwehr.rss2'

      expect(presseportal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed of one podcast', () => {
      const value = 'https://www.presseportal.de/rss/podcast_9077.rss2'

      expect(presseportal.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(presseportal, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(presseportal, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(presseportal, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(presseportal.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
