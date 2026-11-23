import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase } from './cases.js'
import { launchpad } from './launchpad.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['http://feeds.launchpad.net/announcements.atom', { key: 'launchpad:announcements' }],
  ['https://feeds.launchpad.net/announcements.atom', { key: 'launchpad:announcements' }],
  [
    'http://feeds.launchpad.net/example/announcements.atom',
    { key: 'launchpad:project-announcements' },
  ],
  [
    'https://feeds.launchpad.net/example/announcements.atom',
    { key: 'launchpad:project-announcements' },
  ],
  ['http://feeds.launchpad.net/bugs/latest-bugs.atom', { key: 'launchpad:bugs' }],
  ['http://feeds.launchpad.net/example/latest-bugs.atom', { key: 'launchpad:project-bugs' }],
  ['https://feeds.launchpad.net/example/latest-bugs.atom', { key: 'launchpad:project-bugs' }],
  ['http://feeds.launchpad.net/~example/latest-bugs.atom', { key: 'launchpad:person-bugs' }],
  ['https://feeds.launchpad.net/~example/latest-bugs.atom', { key: 'launchpad:person-bugs' }],
  [
    'http://feeds.launchpad.net/example/+source/package/latest-bugs.atom',
    { key: 'launchpad:package-bugs' },
  ],
  [
    'https://feeds.launchpad.net/example/+source/package/latest-bugs.atom',
    { key: 'launchpad:package-bugs' },
  ],
  ['http://feeds.launchpad.net/bugs/123/bug.atom', { key: 'launchpad:bug' }],
  ['http://feeds.launchpad.net/~example/project/trunk/branch.atom', { key: 'launchpad:branch' }],
  ['https://feeds.launchpad.net/~example/project/trunk/branch.atom', { key: 'launchpad:branch' }],
  [
    'http://feeds.launchpad.net/~example/distro/series/package/branch/branch.atom',
    { key: 'launchpad:branch' },
  ],
  ['http://feeds.launchpad.net/example/branches.atom', { key: 'launchpad:project-branches' }],
  ['https://feeds.launchpad.net/example/branches.atom', { key: 'launchpad:project-branches' }],
  ['http://feeds.launchpad.net/~example/branches.atom', { key: 'launchpad:person-branches' }],
  ['http://feeds.launchpad.net/example/revisions.atom', { key: 'launchpad:project-revisions' }],
  ['http://feeds.launchpad.net/~example/revisions.atom', { key: 'launchpad:person-revisions' }],
  ['https://feeds.launchpad.net/~example/revisions.atom', { key: 'launchpad:person-revisions' }],
]

const feedMainUrlCases = [
  'http://feeds.launchpad.net/announcements.atom',
  'https://feeds.launchpad.net/announcements.atom',
  'https://feeds.launchpad.net/example/announcements.atom',
  'https://feeds.launchpad.net/~example/latest-bugs.atom',
  'http://feeds.launchpad.net/~example/project/trunk/branch.atom',
]

describe('launchpad', () => {
  describe('hosts', () => {
    it('should list the main, Bugs and Code hosts', () => {
      const expected = { exact: ['launchpad.net', 'bugs.launchpad.net', 'code.launchpad.net'] }

      expect(launchpad.hosts).toEqual(expected)
    })
  })

  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(launchpad.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a project page', () => {
      const value = 'https://launchpad.net/example'

      expect(launchpad.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the main host', () => {
      const value = 'http://launchpad.net/example/announcements.atom'

      expect(launchpad.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a branch feed path without the owner tilde', () => {
      const value = 'http://feeds.launchpad.net/example/project/trunk/branch.atom'

      expect(launchpad.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed name no row has', () => {
      const value = 'http://feeds.launchpad.net/example/unknown.atom'

      expect(launchpad.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the branches feed of a source package', () => {
      const value = 'http://feeds.launchpad.net/example/+source/package/branches.atom'

      expect(launchpad.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'http://example.com/example/announcements.atom'

      expect(launchpad.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a bug feed whose id is not digits', () => {
      const value = 'http://feeds.launchpad.net/bugs/bugtrackers/bug.atom'

      expect(launchpad.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the site announcements feed', () => {
      const expected = 'http://feeds.launchpad.net/announcements.atom'

      expect(launchpad.feeds.getFeedUrl('announcements')).toBe(expected)
    })

    it('should build the announcements feed of a project', () => {
      const value = { project: 'example' }
      const expected = 'http://feeds.launchpad.net/example/announcements.atom'

      expect(launchpad.feeds.getFeedUrl('project-announcements', value)).toBe(expected)
    })

    it('should return undefined for the project announcements feed without a project', () => {
      const value = {}

      expect(launchpad.feeds.getFeedUrl('project-announcements', value)).toBeUndefined()
    })

    it('should build the site latest bugs feed', () => {
      const expected = 'http://feeds.launchpad.net/bugs/latest-bugs.atom'

      expect(launchpad.feeds.getFeedUrl('bugs')).toBe(expected)
    })

    it('should build the latest bugs feed of a project', () => {
      const value = { project: 'example' }
      const expected = 'http://feeds.launchpad.net/example/latest-bugs.atom'

      expect(launchpad.feeds.getFeedUrl('project-bugs', value)).toBe(expected)
    })

    it('should build the latest bugs feed of a person', () => {
      const value = { username: 'example' }
      const expected = 'http://feeds.launchpad.net/~example/latest-bugs.atom'

      expect(launchpad.feeds.getFeedUrl('person-bugs', value)).toBe(expected)
    })

    it('should build the latest bugs feed of a source package', () => {
      const value = {
        distribution: 'example',
        sourcePackage: 'package',
      }
      const expected = 'http://feeds.launchpad.net/example/+source/package/latest-bugs.atom'

      expect(launchpad.feeds.getFeedUrl('package-bugs', value)).toBe(expected)
    })

    it('should build the feed of a bug', () => {
      const value = { bugId: '123' }
      const expected = 'http://feeds.launchpad.net/bugs/123/bug.atom'

      expect(launchpad.feeds.getFeedUrl('bug', value)).toBe(expected)
    })

    it('should return undefined for the feed of a bug whose id is not digits', () => {
      const value = { bugId: 'bugtrackers' }

      expect(launchpad.feeds.getFeedUrl('bug', value)).toBeUndefined()
    })

    it('should build the feed of a project branch', () => {
      const value = {
        owner: 'example',
        project: 'project',
        branch: 'trunk',
      }
      const expected = 'http://feeds.launchpad.net/~example/project/trunk/branch.atom'

      expect(launchpad.feeds.getFeedUrl('branch', value)).toBe(expected)
    })

    it('should build the feed of a source package branch', () => {
      const value = {
        owner: 'example',
        distribution: 'distro',
        series: 'series',
        sourcePackage: 'package',
        branch: 'branch',
      }
      const expected =
        'http://feeds.launchpad.net/~example/distro/series/package/branch/branch.atom'

      expect(launchpad.feeds.getFeedUrl('branch', value)).toBe(expected)
    })

    it('should build the branches feed of a project', () => {
      const value = { project: 'example' }
      const expected = 'http://feeds.launchpad.net/example/branches.atom'

      expect(launchpad.feeds.getFeedUrl('project-branches', value)).toBe(expected)
    })

    it('should build the branches feed of a person', () => {
      const value = { username: 'example' }
      const expected = 'http://feeds.launchpad.net/~example/branches.atom'

      expect(launchpad.feeds.getFeedUrl('person-branches', value)).toBe(expected)
    })

    it('should build the revisions feed of a project', () => {
      const value = { project: 'example' }
      const expected = 'http://feeds.launchpad.net/example/revisions.atom'

      expect(launchpad.feeds.getFeedUrl('project-revisions', value)).toBe(expected)
    })

    it('should build the revisions feed of a person', () => {
      const value = { username: 'example' }
      const expected = 'http://feeds.launchpad.net/~example/revisions.atom'

      expect(launchpad.feeds.getFeedUrl('person-revisions', value)).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the bug feed with its hint', () => {
      const value = { bugId: '123' }
      const expected: FeedEntry = {
        uri: 'http://feeds.launchpad.net/bugs/123/bug.atom',
        hint: { key: 'launchpad:bug' },
      }

      expect(launchpad.feeds.getFeedEntry('bug', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [launchpad])).toBeUndefined()
    })

    it('should return undefined for a project page', () => {
      const value = 'https://launchpad.net/example'

      expect(getMainFeedUrl(value, [launchpad])).toBeUndefined()
    })
  })
})
