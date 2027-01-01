import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { presseportal } from './presseportal.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.presseportal.de/rss/pm_6694.rss2', { key: 'presseportal:newsroom' }],
  ['https://www.presseportal.de/en/rss/pm_6694.rss2', { key: 'presseportal:english-newsroom' }],
  ['https://www.presseportal.de/rss/st/Medien.rss2', { key: 'presseportal:topic' }],
  ['https://www.presseportal.de/en/rss/st/Medien.rss2', { key: 'presseportal:english-topic' }],
  ['https://www.presseportal.de/rss/presseportal.rss2', { key: 'presseportal:site' }],
  ['https://www.presseportal.de/en/rss/presseportal.rss2', { key: 'presseportal:english-site' }],
  ['http://www.presseportal.de/rss/pm_6694.rss2', { key: 'presseportal:newsroom' }],
  ['https://www.presseportal.de/rss/dienststelle_6313.rss2', { key: 'presseportal:office' }],
  ['https://www.presseportal.de/rss/polizei/r/Aalen.rss2', { key: 'presseportal:police-region' }],
  ['https://www.presseportal.de/rss/polizei/laender/2.rss2', { key: 'presseportal:police-state' }],
  ['https://www.presseportal.de/rss/polizei/typ/3.rss2', { key: 'presseportal:police-service' }],
  ['https://www.presseportal.de/rss/r/Hamburg.rss2', { key: 'presseportal:region' }],
  ['https://www.presseportal.de/rss/polizei.rss2', { key: 'presseportal:police' }],
  ['https://www.presseportal.de/rss/politik.rss2', { key: 'presseportal:category' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://presseportal.de/rss/pm_6694.rss2', { key: 'presseportal:newsroom' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.presseportal.de/rss/pm_6694.rss2?langid=1',
    'https://www.presseportal.de/rss/pm_6694.rss2',
  ],
  [
    'https://www.presseportal.de/en/rss/pm_6694.rss2?langid=1',
    'https://www.presseportal.de/rss/pm_6694.rss2',
  ],
  ['https://www.presseportal.de/rss/pm_6694.rss', 'https://www.presseportal.de/rss/pm_6694.rss2'],
  [
    'https://www.presseportal.de/en/rss/pm_6694.rss2?langid=2',
    'https://www.presseportal.de/en/rss/pm_6694.rss2',
  ],
  [
    'https://www.presseportal.de/rss/pm_6694.rss2?langid=2',
    'https://www.presseportal.de/en/rss/pm_6694.rss2',
  ],
  [
    'https://www.presseportal.de/rss/st/Medien.rss2?langid=1',
    'https://www.presseportal.de/rss/st/Medien.rss2',
  ],
  [
    'https://www.presseportal.de/en/rss/st/Medien.rss2?langid=1',
    'https://www.presseportal.de/rss/st/Medien.rss2',
  ],
  [
    'https://www.presseportal.de/rss/st/Medien.rss',
    'https://www.presseportal.de/rss/st/Medien.rss2',
  ],
  [
    'https://www.presseportal.de/en/rss/st/Medien.rss2?langid=2',
    'https://www.presseportal.de/en/rss/st/Medien.rss2',
  ],
  [
    'https://www.presseportal.de/rss/st/Medien.rss2?langid=2',
    'https://www.presseportal.de/en/rss/st/Medien.rss2',
  ],
  [
    'https://www.presseportal.de/rss/presseportal.rss2?langid=1',
    'https://www.presseportal.de/rss/presseportal.rss2',
  ],
  [
    'https://www.presseportal.de/en/rss/presseportal.rss2?langid=1',
    'https://www.presseportal.de/rss/presseportal.rss2',
  ],
  [
    'https://www.presseportal.de/rss/presseportal.rss',
    'https://www.presseportal.de/rss/presseportal.rss2',
  ],
  [
    'https://www.presseportal.de/en/rss/presseportal.rss2?langid=2',
    'https://www.presseportal.de/en/rss/presseportal.rss2',
  ],
  [
    'https://www.presseportal.de/rss/presseportal.rss2?langid=2',
    'https://www.presseportal.de/en/rss/presseportal.rss2',
  ],
  [
    'https://www.presseportal.de/rss/dienststelle_6313.rss2?langid=1',
    'https://www.presseportal.de/rss/dienststelle_6313.rss2',
  ],
  [
    'https://www.presseportal.de/rss/dst_6313.rss2',
    'https://www.presseportal.de/rss/dienststelle_6313.rss2',
  ],
  [
    'https://www.presseportal.de/rss/dienststelle_6313.rss',
    'https://www.presseportal.de/rss/dienststelle_6313.rss2',
  ],
  [
    'https://www.presseportal.de/rss/politik.rss2?langid=1',
    'https://www.presseportal.de/rss/politik.rss2',
  ],
  [
    'https://www.presseportal.de/rss/r/K%F6ln.rss2',
    'https://www.presseportal.de/rss/r/K%F6ln.rss2',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://presseportal.de/rss/pm_6694.rss2', 'https://www.presseportal.de/rss/pm_6694.rss2'],
]

const feedLeftAloneUrls: Array<string> = [
  'https://www.presseportal.de/nr/6694',
  'https://www.presseportal.de/rss/example.rss2',
  'https://www.presseportal.de/rss/podcast_9077.rss2',
  'https://www.presseportal.de/rss/polizei/laender/bayern.rss2',
  'https://www.presseportal.ch/rss/pm_6694.rss2',
]

const stateFeedCases: Array<[name: string, feedUrl: string]> = [
  ['baden-wuerttemberg', 'https://www.presseportal.de/rss/polizei/laender/1.rss2'],
  ['bayern', 'https://www.presseportal.de/rss/polizei/laender/2.rss2'],
  ['berlin-brandenburg', 'https://www.presseportal.de/rss/polizei/laender/3.rss2'],
  ['bremen', 'https://www.presseportal.de/rss/polizei/laender/4.rss2'],
  ['hamburg', 'https://www.presseportal.de/rss/polizei/laender/5.rss2'],
  ['hessen', 'https://www.presseportal.de/rss/polizei/laender/6.rss2'],
  ['mecklenburg-vorpommern', 'https://www.presseportal.de/rss/polizei/laender/7.rss2'],
  ['niedersachsen', 'https://www.presseportal.de/rss/polizei/laender/8.rss2'],
  ['nordrhein-westfalen', 'https://www.presseportal.de/rss/polizei/laender/9.rss2'],
  ['rheinland-pfalz', 'https://www.presseportal.de/rss/polizei/laender/10.rss2'],
  ['saarland', 'https://www.presseportal.de/rss/polizei/laender/13.rss2'],
  ['sachsen', 'https://www.presseportal.de/rss/polizei/laender/14.rss2'],
  ['sachsen-anhalt', 'https://www.presseportal.de/rss/polizei/laender/16.rss2'],
  ['schleswig-holstein', 'https://www.presseportal.de/rss/polizei/laender/11.rss2'],
  ['thueringen', 'https://www.presseportal.de/rss/polizei/laender/15.rss2'],
]

const serviceFeedCases: Array<[name: string, feedUrl: string]> = [
  ['bundesbehoerden', 'https://www.presseportal.de/rss/polizei/typ/1.rss2'],
  ['bundespolizei', 'https://www.presseportal.de/rss/polizei/typ/2.rss2'],
  ['feuerwehr', 'https://www.presseportal.de/rss/polizei/typ/3.rss2'],
  ['polizei', 'https://www.presseportal.de/rss/polizei/typ/4.rss2'],
  ['staatsanwaltschaft', 'https://www.presseportal.de/rss/polizei/typ/5.rss2'],
  ['zoll', 'https://www.presseportal.de/rss/polizei/typ/6.rss2'],
  ['thw', 'https://www.presseportal.de/rss/polizei/typ/7.rss2'],
]

describe('presseportal', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(presseportal, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(presseportal.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(presseportal, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a newsroom', () => {
      const value = {
        scheme: 'https',
        newsroomId: '6694',
      }
      const expected = 'https://www.presseportal.de/rss/pm_6694.rss2'

      expect(presseportal.getFeedUrl('newsroom', { values: value })).toBe(expected)
    })

    it('should build the English feed of a newsroom', () => {
      const value = {
        scheme: 'https',
        newsroomId: '6694',
      }
      const expected = 'https://www.presseportal.de/en/rss/pm_6694.rss2'

      expect(presseportal.getFeedUrl('english-newsroom', { values: value })).toBe(expected)
    })

    it('should build the feed of a police office', () => {
      const value = {
        scheme: 'https',
        officeId: '6313',
      }
      const expected = 'https://www.presseportal.de/rss/dienststelle_6313.rss2'

      expect(presseportal.getFeedUrl('office', { values: value })).toBe(expected)
    })

    it('should build the feed of a topic', () => {
      const value = {
        scheme: 'https',
        topic: 'Medien',
      }
      const expected = 'https://www.presseportal.de/rss/st/Medien.rss2'

      expect(presseportal.getFeedUrl('topic', { values: value })).toBe(expected)
    })

    it('should build the English feed of a topic', () => {
      const value = {
        scheme: 'https',
        topic: 'Medien',
      }
      const expected = 'https://www.presseportal.de/en/rss/st/Medien.rss2'

      expect(presseportal.getFeedUrl('english-topic', { values: value })).toBe(expected)
    })

    it('should build the feed of the site', () => {
      const value = { scheme: 'https' }
      const expected = 'https://www.presseportal.de/rss/presseportal.rss2'

      expect(presseportal.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should build the English feed of the site', () => {
      const value = { scheme: 'https' }
      const expected = 'https://www.presseportal.de/en/rss/presseportal.rss2'

      expect(presseportal.getFeedUrl('english-site', { values: value })).toBe(expected)
    })

    it('should build the feed of a region', () => {
      const value = {
        scheme: 'https',
        region: 'Frankfurt am Main',
      }
      const expected = 'https://www.presseportal.de/rss/r/Frankfurt%20am%20Main.rss2'

      expect(presseportal.getFeedUrl('region', { values: value })).toBe(expected)
    })

    it('should build the police feed of a region', () => {
      const value = {
        scheme: 'https',
        region: 'Aalen',
      }
      const expected = 'https://www.presseportal.de/rss/polizei/r/Aalen.rss2'

      expect(presseportal.getFeedUrl('police-region', { values: value })).toBe(expected)
    })

    it('should build the police feed of a state by its number', () => {
      const value = {
        scheme: 'https',
        state: '2',
      }
      const expected = 'https://www.presseportal.de/rss/polizei/laender/2.rss2'

      expect(presseportal.getFeedUrl('police-state', { values: value })).toBe(expected)
    })

    it('should build nothing for an unknown state', () => {
      const value = {
        scheme: 'https',
        state: 'example',
      }

      expect(presseportal.getFeedUrl('police-state', { values: value })).toBeUndefined()
    })

    it('should build nothing for an unknown kind of service', () => {
      const value = {
        scheme: 'https',
        service: 'example',
      }

      expect(presseportal.getFeedUrl('police-service', { values: value })).toBeUndefined()
    })

    it('should build the police feed', () => {
      const value = { scheme: 'https' }
      const expected = 'https://www.presseportal.de/rss/polizei.rss2'

      expect(presseportal.getFeedUrl('police', { values: value })).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = {
        scheme: 'https',
        category: 'politik',
      }
      const expected = 'https://www.presseportal.de/rss/politik.rss2'

      expect(presseportal.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it.each(stateFeedCases)(
      'should build the police feed of the state %s as %s',
      (value, expected) => {
        const options = { values: { scheme: 'https', state: value } }

        expect(presseportal.getFeedUrl('police-state', options)).toBe(expected)
      },
    )

    it.each(serviceFeedCases)(
      'should build the feed of the service %s as %s',
      (value, expected) => {
        const options = { values: { scheme: 'https', service: value } }

        expect(presseportal.getFeedUrl('police-service', options)).toBe(expected)
      },
    )
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as %s', (value, expected) => {
      expectMainFeedUrl(presseportal, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(presseportal.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as %s', (value, expected) => {
        expectMainFeedUrl(presseportal, [value, expected], true)
      })
    })
  })
})
