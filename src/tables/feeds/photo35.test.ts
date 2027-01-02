import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { photo35 } from './photo35.js'

type Photo35Key = Parameters<typeof photo35.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://35photo.pro/rss/user_30370.xml', { key: '35photo:user' }],
  ['https://35photo.pro/rss/community_768.xml', { key: '35photo:community' }],
  ['https://35photo.pro/rss/photo_day.xml', { key: '35photo:photo-of-the-day' }],
  ['https://35photo.pro/rss/photo_new.xml', { key: '35photo:new-photos' }],
  ['https://35photo.pro/rss/', { key: '35photo:new-photos' }],
  ['https://35photo.ru/rss/user_30370.xml', { key: '35photo:user' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://35photo.pro/rss/', 'https://35photo.pro/rss/photo_new.xml'],
  ['https://35photo.ru/rss/user_30370.xml', 'https://35photo.pro/rss/user_30370.xml'],
  ['https://35photo.ru/rss/community_768.xml', 'https://35photo.pro/rss/community_768.xml'],
  ['https://35photo.ru/rss/photo_day.xml', 'https://35photo.pro/rss/photo_day.xml'],
  ['https://35photo.ru/rss/photo_new.xml', 'https://35photo.pro/rss/photo_new.xml'],
  ['https://en.35photo.pro/rss/user_30370.xml', 'https://35photo.pro/rss/user_30370.xml'],
  ['https://ru.35photo.pro/rss/user_30370.xml', 'https://35photo.pro/rss/user_30370.xml'],
  ['https://en.35photo.ru/rss/user_30370.xml', 'https://35photo.pro/rss/user_30370.xml'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://35photo.pro//rss/user_30370.xml', 'https://35photo.pro/rss/user_30370.xml'],
  ['https://www.35photo.pro/rss/user_30370.xml', 'https://35photo.pro/rss/user_30370.xml'],
]

const feedBuildCases: Array<[Photo35Key, UrlValues, string]> = [
  ['user', { userId: '30370' }, 'https://35photo.pro/rss/user_30370.xml'],
  ['community', { communityId: '768' }, 'https://35photo.pro/rss/community_768.xml'],
  ['photo-of-the-day', {}, 'https://35photo.pro/rss/photo_day.xml'],
  ['new-photos', {}, 'https://35photo.pro/rss/photo_new.xml'],
]

describe('photo35', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(photo35, [value, expected], false)
    })

    it('should return undefined for the page of a user', () => {
      const value = 'https://35photo.pro/serduk/'

      expect(photo35.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(photo35, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(photo35, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(photo35.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
