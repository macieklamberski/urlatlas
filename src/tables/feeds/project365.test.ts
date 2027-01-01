import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { project365 } from './project365.js'

type Project365Key = Parameters<typeof project365.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://365project.org/browse/latest/feed', { key: 'project-365:latest-photos' }],
  ['https://365project.org/annymalla/feed', { key: 'project-365:photos' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://365project.org/Annymalla/feed', { key: 'project-365:photos' }],
  ['https://365project.org/annymalla/feed/', { key: 'project-365:photos' }],
  ['https://www.365project.org/annymalla/feed', { key: 'project-365:photos' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://365project.org/annymalla/feed?page=2', 'https://365project.org/annymalla/feed'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://365project.org/Annymalla/feed/', 'https://365project.org/annymalla/feed'],
  ['http://www.365project.org/browse/latest/feed', 'http://365project.org/browse/latest/feed'],
]

const feedBuildCases: Array<[Project365Key, UrlValues, string]> = [
  ['photos', { username: 'annymalla' }, 'https://365project.org/annymalla/feed'],
  ['photos', { username: 'Annymalla' }, 'https://365project.org/annymalla/feed'],
  ['latest-photos', {}, 'https://365project.org/browse/latest/feed'],
]

describe('project-365', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(project365, [value, expected], false)
    })

    it('should return undefined for the page of a member', () => {
      const value = 'https://365project.org/annymalla'

      expect(project365.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(project365, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(project365, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(project365, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(project365.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
