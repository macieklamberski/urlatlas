import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { nber } from './nber.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://back.nber.org/rss/new.xml', { key: 'nber:papers' }],
  ['http://back.nber.org/rss/new.xml', { key: 'nber:papers' }],
  ['https://www.nber.org/rss/new.xml', { key: 'nber:papers' }],
  ['https://back.nber.org/rss/newefg.xml', { key: 'nber:program' }],
  ['https://www.nber.org/rss/newefg.xml', { key: 'nber:program' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://nber.org/rss/new.xml', { key: 'nber:papers' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.nber.org/rss/new.xml', 'https://back.nber.org/rss/new.xml'],
  ['https://www.nber.org/rss/newefg.xml', 'https://back.nber.org/rss/newefg.xml'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://nber.org/rss/new.xml', 'https://back.nber.org/rss/new.xml'],
]

const feedLeftAloneUrls: Array<string> = [
  'https://back.nber.org/rss/releases.xml',
  'https://back.nber.org/rss/digest.xml',
  'https://www.nber.org/papers',
  'https://example.com/rss/new.xml',
]

const programFeedCases: Array<[name: string, feedUrl: string]> = [
  ['asset-pricing', 'https://back.nber.org/rss/newap.xml'],
  ['children-and-families', 'https://back.nber.org/rss/newch.xml'],
  ['corporate-finance', 'https://back.nber.org/rss/newcf.xml'],
  ['development-american-economy', 'https://back.nber.org/rss/newdae.xml'],
  ['development-economics', 'https://back.nber.org/rss/newdev.xml'],
  ['economic-fluctuations-and-growth', 'https://back.nber.org/rss/newefg.xml'],
  ['economics-aging', 'https://back.nber.org/rss/newag.xml'],
  ['economics-education', 'https://back.nber.org/rss/newed.xml'],
  ['economics-health', 'https://back.nber.org/rss/neweh.xml'],
  ['environment-and-energy-economics', 'https://back.nber.org/rss/neweee.xml'],
  ['industrial-organization', 'https://back.nber.org/rss/newio.xml'],
  ['international-finance-and-macroeconomics', 'https://back.nber.org/rss/newifm.xml'],
  ['international-trade-and-investment', 'https://back.nber.org/rss/newiti.xml'],
  ['labor-studies', 'https://back.nber.org/rss/newls.xml'],
  ['law-and-economics', 'https://back.nber.org/rss/newle.xml'],
  ['monetary-economics', 'https://back.nber.org/rss/newme.xml'],
  ['political-economy', 'https://back.nber.org/rss/newpol.xml'],
  ['productivity-innovation-and-entrepreneurship', 'https://back.nber.org/rss/newpr.xml'],
  ['public-economics', 'https://back.nber.org/rss/newpe.xml'],
]

describe('nber', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(nber, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(nber.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(nber, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of new papers', () => {
      const value = { scheme: 'https' }
      const expected = 'https://back.nber.org/rss/new.xml'

      expect(nber.getFeedUrl('papers', { values: value })).toBe(expected)
    })

    it('should build the feed of a program by its code', () => {
      const value = {
        scheme: 'https',
        program: 'efg',
      }
      const expected = 'https://back.nber.org/rss/newefg.xml'

      expect(nber.getFeedUrl('program', { values: value })).toBe(expected)
    })

    it('should build nothing for a program with no feed', () => {
      const value = {
        scheme: 'https',
        program: 'example-working-group',
      }

      expect(nber.getFeedUrl('program', { values: value })).toBeUndefined()
    })

    it.each(programFeedCases)(
      'should build the feed of the program %s as %s',
      (value, expected) => {
        const options = { values: { scheme: 'https', program: value } }

        expect(nber.getFeedUrl('program', options)).toBe(expected)
      },
    )
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as %s', (value, expected) => {
      expectMainFeedUrl(nber, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(nber.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as %s', (value, expected) => {
        expectMainFeedUrl(nber, [value, expected], true)
      })
    })
  })
})
