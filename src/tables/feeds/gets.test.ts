import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { gets } from './gets.js'

type GetsKey = Parameters<typeof gets.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://www.gets.govt.nz/AC/ExternalRSSFeed.htm?clientOrganisationID=542051',
    { key: 'gets:agency' },
  ],
  [
    'https://www.gets.govt.nz/GETS/ExternalRSSFeed.htm?clientOrganisationID=542051',
    { key: 'gets:agency' },
  ],
  ['https://www.gets.govt.nz/GETS/ExternalRSSFeed.htm', { key: 'gets:tenders' }],
  ['https://www.gets.govt.nz/AC/ExternalRSSFeed.htm', { key: 'gets:tenders' }],
  [
    'https://www.gets.govt.nz/ExternalRSSFeed.htm?clientOrganisationID=542051',
    { key: 'gets:agency' },
  ],
  ['https://www.gets.govt.nz/ExternalRSSFeed.htm', { key: 'gets:tenders' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  [
    'https://gets.govt.nz/AC/ExternalRSSFeed.htm?clientOrganisationID=542051',
    { key: 'gets:agency' },
  ],
]

const unclaimedUrls = ['https://www.gets.govt.nz/AC/ClientOrganisationTenders.htm?action=open']

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.gets.govt.nz/ExternalRSSFeed.htm?clientOrganisationID=542051',
    'https://www.gets.govt.nz/GETS/ExternalRSSFeed.htm?clientOrganisationID=542051',
  ],
  [
    'https://www.gets.govt.nz/ExternalRSSFeed.htm',
    'https://www.gets.govt.nz/GETS/ExternalRSSFeed.htm',
  ],
  [
    'https://www.gets.govt.nz/AC/ExternalRSSFeed.htm',
    'https://www.gets.govt.nz/GETS/ExternalRSSFeed.htm',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://gets.govt.nz/AC/ExternalRSSFeed.htm?clientOrganisationID=542051',
    'https://www.gets.govt.nz/AC/ExternalRSSFeed.htm?clientOrganisationID=542051',
  ],
]

const feedBuildCases: Array<[GetsKey, UrlValues, string]> = [
  [
    'agency',
    { agency: 'AC', organisationId: '542051' },
    'https://www.gets.govt.nz/AC/ExternalRSSFeed.htm?clientOrganisationID=542051',
  ],
  [
    'agency',
    { organisationId: '542051' },
    'https://www.gets.govt.nz/GETS/ExternalRSSFeed.htm?clientOrganisationID=542051',
  ],
  ['tenders', {}, 'https://www.gets.govt.nz/GETS/ExternalRSSFeed.htm'],
]

describe('gets', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(gets, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(gets.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(gets, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(gets, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(gets, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(gets.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
