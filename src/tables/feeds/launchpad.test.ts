import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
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
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(launchpad, [value, expected], false)
    })

    it('should return undefined for a project page', () => {
      const value = 'https://launchpad.net/example'

      expect(launchpad.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the main host', () => {
      const value = 'http://launchpad.net/example/announcements.atom'

      expect(launchpad.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a branch feed path without the owner tilde', () => {
      const value = 'http://feeds.launchpad.net/example/project/trunk/branch.atom'

      expect(launchpad.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed name no row has', () => {
      const value = 'http://feeds.launchpad.net/example/unknown.atom'

      expect(launchpad.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the branches feed of a source package', () => {
      const value = 'http://feeds.launchpad.net/example/+source/package/branches.atom'

      expect(launchpad.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'http://example.com/example/announcements.atom'

      expect(launchpad.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a bug feed whose id is not digits', () => {
      const value = 'http://feeds.launchpad.net/bugs/bugtrackers/bug.atom'

      expect(launchpad.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the site announcements feed', () => {
      const expected = 'https://feeds.launchpad.net/announcements.atom'

      expect(launchpad.getFeedUrl('announcements')).toBe(expected)
    })

    it('should build the announcements feed of a project', () => {
      const value = { project: 'example' }
      const expected = 'https://feeds.launchpad.net/example/announcements.atom'

      expect(launchpad.getFeedUrl('project-announcements', { values: value })).toBe(expected)
    })

    it('should build the site latest bugs feed', () => {
      const expected = 'https://feeds.launchpad.net/bugs/latest-bugs.atom'

      expect(launchpad.getFeedUrl('bugs')).toBe(expected)
    })

    it('should build the latest bugs feed of a project', () => {
      const value = { project: 'example' }
      const expected = 'https://feeds.launchpad.net/example/latest-bugs.atom'

      expect(launchpad.getFeedUrl('project-bugs', { values: value })).toBe(expected)
    })

    it('should build the latest bugs feed of a person', () => {
      const value = { username: 'example' }
      const expected = 'https://feeds.launchpad.net/~example/latest-bugs.atom'

      expect(launchpad.getFeedUrl('person-bugs', { values: value })).toBe(expected)
    })

    it('should build the latest bugs feed of a source package', () => {
      const value = {
        distribution: 'example',
        sourcePackage: 'package',
      }
      const expected = 'https://feeds.launchpad.net/example/+source/package/latest-bugs.atom'

      expect(launchpad.getFeedUrl('package-bugs', { values: value })).toBe(expected)
    })

    it('should build the feed of a bug', () => {
      const value = { bugId: '123' }
      const expected = 'https://feeds.launchpad.net/bugs/123/bug.atom'

      expect(launchpad.getFeedUrl('bug', { values: value })).toBe(expected)
    })

    it('should return undefined for the feed of a bug whose id is not digits', () => {
      const value = { bugId: 'bugtrackers' }

      expect(launchpad.getFeedUrl('bug', { values: value })).toBeUndefined()
    })

    it('should build the feed of a project branch', () => {
      const value = {
        owner: 'example',
        project: 'project',
        branch: 'trunk',
      }
      const expected = 'https://feeds.launchpad.net/~example/project/trunk/branch.atom'

      expect(launchpad.getFeedUrl('branch', { values: value })).toBe(expected)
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
        'https://feeds.launchpad.net/~example/distro/series/package/branch/branch.atom'

      expect(launchpad.getFeedUrl('branch', { values: value })).toBe(expected)
    })

    it('should build the branches feed of a project', () => {
      const value = { project: 'example' }
      const expected = 'https://feeds.launchpad.net/example/branches.atom'

      expect(launchpad.getFeedUrl('project-branches', { values: value })).toBe(expected)
    })

    it('should build the branches feed of a person', () => {
      const value = { username: 'example' }
      const expected = 'https://feeds.launchpad.net/~example/branches.atom'

      expect(launchpad.getFeedUrl('person-branches', { values: value })).toBe(expected)
    })

    it('should build the revisions feed of a project', () => {
      const value = { project: 'example' }
      const expected = 'https://feeds.launchpad.net/example/revisions.atom'

      expect(launchpad.getFeedUrl('project-revisions', { values: value })).toBe(expected)
    })

    it('should build the revisions feed of a person', () => {
      const value = { username: 'example' }
      const expected = 'https://feeds.launchpad.net/~example/revisions.atom'

      expect(launchpad.getFeedUrl('person-revisions', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the bug feed with its hint', () => {
      const value = { bugId: '123' }
      const expected: FeedEntry = {
        uri: 'https://feeds.launchpad.net/bugs/123/bug.atom',
        hint: { key: 'launchpad:bug' },
      }

      expect(launchpad.getFeedEntry('bug', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should keep %s', (value) => {
      expectMainFeedUrl(launchpad, [value, value], false)
    })

    it('should return undefined for a project page', () => {
      const value = 'https://launchpad.net/example'

      expect(launchpad.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
