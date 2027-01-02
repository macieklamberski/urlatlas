import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { mathnet } from './mathnet.js'

type MathnetKey = Parameters<typeof mathnet.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://www.mathnet.ru/rss/rssLastIssue.phtml?jrnid=rm&option_lang=eng',
    { key: 'mathnet:last-issue' },
  ],
  [
    'https://www.mathnet.ru/rss/rssLastIssue.phtml?jrnid=rm&option_lang=rus',
    { key: 'mathnet:last-issue' },
  ],
  ['https://www.mathnet.ru/rss/rssLastIssue.phtml?jrnid=rm', { key: 'mathnet:last-issue' }],
  [
    'https://www.mathnet.ru/rss/rssRecentIssues.phtml?jrnid=rm&option_lang=eng',
    { key: 'mathnet:recent-issues' },
  ],
  [
    'https://www.mathnet.ru/rss/rssRecentIssues.phtml?mode=archive&jrnid=rm&option_lang=eng',
    { key: 'mathnet:recent-issues' },
  ],
  ['https://www.mathnet.ru/rss/rssRecentIssues.phtml?jrnid=rm', { key: 'mathnet:recent-issues' }],
  [
    'https://www.mathnet.ru/rss/rssRecentIssues.phtml?option_lang=eng',
    { key: 'mathnet:all-recent-issues' },
  ],
  ['https://www.mathnet.ru/rss/rssRecentIssues.phtml', { key: 'mathnet:all-recent-issues' }],
  [
    'https://www.mathnet.ru/rss/rssConference.phtml?option_lang=eng',
    { key: 'mathnet:conferences' },
  ],
  ['https://www.mathnet.ru/rss/rssConference.phtml', { key: 'mathnet:conferences' }],
  ['https://www.mathnet.ru/rss/rssSeminars.phtml?option_lang=eng', { key: 'mathnet:seminars' }],
  ['https://www.mathnet.ru/rss/rssSeminars.phtml', { key: 'mathnet:seminars' }],
  ['https://www.mathnet.ru/rss/rssVideolibrary.phtml?option_lang=eng', { key: 'mathnet:videos' }],
  ['https://www.mathnet.ru/rss/rssVideolibrary.phtml', { key: 'mathnet:videos' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  [
    'https://www.mathnet.ru/rss/rssLastIssue.phtml/?jrnid=rm&option_lang=eng',
    { key: 'mathnet:last-issue' },
  ],
  [
    'https://mathnet.ru/rss/rssLastIssue.phtml?jrnid=rm&option_lang=eng',
    { key: 'mathnet:last-issue' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.mathnet.ru/rss/rssLastIssue.phtml?jrnid=rm&option_lang=eng',
    'https://www.mathnet.ru/rss/rssLastIssue.phtml?jrnid=rm&option_lang=eng',
  ],
  [
    'https://www.mathnet.ru/rss/rssLastIssue.phtml?jrnid=rm',
    'https://www.mathnet.ru/rss/rssLastIssue.phtml?jrnid=rm&option_lang=rus',
  ],
  [
    'https://www.mathnet.ru/rss/rssRecentIssues.phtml?mode=archive&jrnid=rm&option_lang=eng',
    'https://www.mathnet.ru/rss/rssRecentIssues.phtml?jrnid=rm&option_lang=eng&mode=archive',
  ],
  [
    'https://www.mathnet.ru/rss/rssRecentIssues.phtml?mode=current&jrnid=rm',
    'https://www.mathnet.ru/rss/rssRecentIssues.phtml?jrnid=rm&option_lang=rus&mode=current',
  ],
  [
    'https://www.mathnet.ru/rss/rssRecentIssues.phtml?mode=current&option_lang=eng',
    'https://www.mathnet.ru/rss/rssRecentIssues.phtml?option_lang=eng&mode=current',
  ],
  [
    'https://www.mathnet.ru/rss/rssRecentIssues.phtml?mode=current',
    'https://www.mathnet.ru/rss/rssRecentIssues.phtml?option_lang=rus&mode=current',
  ],
  [
    'https://www.mathnet.ru/rss/rssConference.phtml',
    'https://www.mathnet.ru/rss/rssConference.phtml?option_lang=rus',
  ],
  [
    'https://www.mathnet.ru/rss/rssSeminars.phtml',
    'https://www.mathnet.ru/rss/rssSeminars.phtml?option_lang=rus',
  ],
  [
    'https://www.mathnet.ru/rss/rssVideolibrary.phtml',
    'https://www.mathnet.ru/rss/rssVideolibrary.phtml?option_lang=rus',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.mathnet.ru/rss/rssLastIssue.phtml/?jrnid=rm&option_lang=eng',
    'https://www.mathnet.ru/rss/rssLastIssue.phtml?jrnid=rm&option_lang=eng',
  ],
  [
    'http://mathnet.ru/rss/rssConference.phtml',
    'http://www.mathnet.ru/rss/rssConference.phtml?option_lang=rus',
  ],
]

const feedBuildCases: Array<[MathnetKey, UrlValues, string]> = [
  [
    'last-issue',
    { journal: 'rm', option_lang: 'eng' },
    'https://www.mathnet.ru/rss/rssLastIssue.phtml?jrnid=rm&option_lang=eng',
  ],
  [
    'last-issue',
    { journal: 'rm' },
    'https://www.mathnet.ru/rss/rssLastIssue.phtml?jrnid=rm&option_lang=rus',
  ],
  [
    'recent-issues',
    { journal: 'rm', option_lang: 'eng' },
    'https://www.mathnet.ru/rss/rssRecentIssues.phtml?jrnid=rm&option_lang=eng',
  ],
  [
    'recent-issues',
    { journal: 'rm', mode: 'archive' },
    'https://www.mathnet.ru/rss/rssRecentIssues.phtml?jrnid=rm&option_lang=rus&mode=archive',
  ],
  [
    'all-recent-issues',
    { option_lang: 'eng' },
    'https://www.mathnet.ru/rss/rssRecentIssues.phtml?option_lang=eng',
  ],
  ['all-recent-issues', {}, 'https://www.mathnet.ru/rss/rssRecentIssues.phtml?option_lang=rus'],
  [
    'conferences',
    { option_lang: 'eng' },
    'https://www.mathnet.ru/rss/rssConference.phtml?option_lang=eng',
  ],
  ['conferences', {}, 'https://www.mathnet.ru/rss/rssConference.phtml?option_lang=rus'],
  [
    'seminars',
    { option_lang: 'eng' },
    'https://www.mathnet.ru/rss/rssSeminars.phtml?option_lang=eng',
  ],
  ['seminars', {}, 'https://www.mathnet.ru/rss/rssSeminars.phtml?option_lang=rus'],
  [
    'videos',
    { option_lang: 'eng' },
    'https://www.mathnet.ru/rss/rssVideolibrary.phtml?option_lang=eng',
  ],
  ['videos', {}, 'https://www.mathnet.ru/rss/rssVideolibrary.phtml?option_lang=rus'],
]

describe('mathnet', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(mathnet, [value, expected], false)
    })

    it('should return undefined for the page of a journal', () => {
      const value = 'https://www.mathnet.ru/php/journal.phtml?jrnid=rm&option_lang=eng'

      expect(mathnet.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a journal that is a number', () => {
      const value = 'https://www.mathnet.ru/rss/rssLastIssue.phtml?jrnid=7&option_lang=eng'

      expect(mathnet.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(mathnet, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(mathnet, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(mathnet, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(mathnet.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
