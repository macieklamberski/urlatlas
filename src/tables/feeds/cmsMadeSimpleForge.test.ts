import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { cmsMadeSimpleForge } from './cmsMadeSimpleForge.js'

type CmsMadeSimpleForgeKey = Parameters<typeof cmsMadeSimpleForge.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'http://dev.cmsmadesimple.org/projects/youtubeplayer.rss',
    { key: 'cms-made-simple-forge:project-files' },
  ],
  [
    'http://dev.cmsmadesimple.org/project/latest_files.rss',
    { key: 'cms-made-simple-forge:latest-files' },
  ],
  [
    'http://dev.cmsmadesimple.org/project/latest_registrations.rss',
    { key: 'cms-made-simple-forge:latest-projects' },
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://dev.cmsmadesimple.org/projects/YouTubePlayer.rss',
    'http://dev.cmsmadesimple.org/projects/youtubeplayer.rss',
  ],
]

const feedBuildCases: Array<[CmsMadeSimpleForgeKey, UrlValues, string]> = [
  [
    'project-files',
    { project: 'youtubeplayer' },
    'https://dev.cmsmadesimple.org/projects/youtubeplayer.rss',
  ],
  ['latest-files', {}, 'https://dev.cmsmadesimple.org/project/latest_files.rss'],
  ['latest-projects', {}, 'https://dev.cmsmadesimple.org/project/latest_registrations.rss'],
]

describe('cmsMadeSimpleForge', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(cmsMadeSimpleForge, [value, expected], false)
    })

    it('should return undefined for the page of a project', () => {
      const value = 'http://dev.cmsmadesimple.org/projects/youtubeplayer'

      expect(cmsMadeSimpleForge.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(cmsMadeSimpleForge, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(cmsMadeSimpleForge.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
