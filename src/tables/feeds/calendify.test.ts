import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedFormat } from '../../types.js'
import { calendify } from './calendify.js'

type CalendifyKey = Parameters<typeof calendify.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://calendify.com/@foss_events/events/atom', { key: 'calendify:calendar', format: 'atom' }],
  ['https://calendify.com/@foss_events/events/rss', { key: 'calendify:calendar', format: 'rss' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  [
    'https://calendify.com/@CuteCalendar/Seasons/atom',
    { key: 'calendify:calendar', format: 'atom' },
  ],
  ['https://calendify.com/@foss_events/events/rss/', { key: 'calendify:calendar', format: 'rss' }],
  [
    'https://www.calendify.com/@foss_events/events/rss',
    { key: 'calendify:calendar', format: 'rss' },
  ],
]

const unclaimedUrls = [
  'https://calendify.com/@foss_events/events',
  'https://calendify.com/@foss_events/rss',
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://calendify.com/@CuteCalendar/Seasons/atom',
    'https://calendify.com/@cutecalendar/seasons/atom',
  ],
  [
    'https://calendify.com/@CuteCalendar/Seasons/rss/',
    'https://calendify.com/@cutecalendar/seasons/rss',
  ],
]

const feedBuildCases: Array<[CalendifyKey, FeedFormat, UrlValues, string]> = [
  [
    'calendar',
    'atom',
    { username: 'foss_events', calendar: 'events' },
    'https://calendify.com/@foss_events/events/atom',
  ],
  [
    'calendar',
    'rss',
    { username: 'foss_events', calendar: 'events' },
    'https://calendify.com/@foss_events/events/rss',
  ],
]

describe('calendify', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(calendify, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(calendify.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(calendify, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(calendify, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed as %s', (key, format, value, expected) => {
      expect(calendify.getFeedUrl(key, { format, values: value })).toBe(expected)
    })
  })
})
