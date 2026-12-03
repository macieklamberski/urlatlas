import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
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

const pageCases: Array<PageCase> = [
  ['https://launchpad.net/', 'home', {}],
  ['https://bugs.launchpad.net/', 'bugsHome', {}],
  ['https://bugs.launchpad.net/ubuntu/+bug/1', 'bug', { a: 'ubuntu', bugId: '1' }],
  [
    'https://code.launchpad.net/~bzr-pqm/bzr/bzr.dev',
    'branch',
    { owner: 'bzr-pqm', project: 'bzr', branch: 'bzr.dev' },
  ],
  [
    'https://code.launchpad.net/~example/distro/series/package/branch',
    'branch',
    {
      owner: 'example',
      distribution: 'distro',
      series: 'series',
      sourcePackage: 'package',
      branch: 'branch',
    },
  ],
  [
    'https://bugs.launchpad.net/ubuntu/+source/bash',
    'sourcePackage',
    { distribution: 'ubuntu', sourcePackage: 'bash' },
  ],
  ['https://code.launchpad.net/~cjwatson', 'codePerson', { username: 'cjwatson' }],
  ['https://launchpad.net/launchpad', 'project', { project: 'launchpad' }],
  ['https://launchpad.net/example', 'project', { project: 'example' }],
  ['https://launchpad.net/~example', 'person', { username: 'example' }],
  ['https://bugs.launchpad.net/example/+bug/123', 'bug', { a: 'example', bugId: '123' }],
  ['https://bugs.launchpad.net/bugs/123', 'bug', { bugId: '123' }],
  [
    'https://bugs.launchpad.net/example/+source/package/+bug/123/comments/4',
    'bug',
    { a: 'example', b: '+source', c: 'package', bugId: '123' },
  ],
  [
    'https://bugs.launchpad.net/example/+source/package',
    'sourcePackage',
    { distribution: 'example', sourcePackage: 'package' },
  ],
  [
    'https://code.launchpad.net/~example/project/trunk',
    'branch',
    { owner: 'example', project: 'project', branch: 'trunk' },
  ],
  ['https://bugs.launchpad.net/example', 'bugsProject', { project: 'example' }],
  ['https://code.launchpad.net/example', 'codeProject', { project: 'example' }],
  ['https://bugs.launchpad.net/~example', 'bugsPerson', { username: 'example' }],
  ['https://code.launchpad.net/~example', 'codePerson', { username: 'example' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://launchpad.net/~example/', 'person', { username: 'example' }],
]

const refusedPageValues: Array<string> = [
  'https://code.launchpad.net/',
  'https://example.com/launchpad',
  'https://code.launchpad.net/~example/project/+git/project',
  'https://code.launchpad.net/~example/project',
  'https://code.launchpad.net/~example/project/trunk/+merge/123',
  'https://launchpad.net/~example/+archive',
  'https://launchpad.net/~',
  'https://launchpad.net/+login',
  'https://launchpad.net/example/+milestones',
  'https://bugs.launchpad.net/example/+bug/abc',
  'https://code.launchpad.net/bugs/123',
  'https://code.launchpad.net/example/+source/package',
  'https://answers.launchpad.net/example',
  'https://example.com/~example',
  'https://example.com/',
  'https://feeds.launchpad.net/example/announcements.atom',
  'http://feeds.launchpad.net/~example/distro/series/package/branch/branch.atom',
  'not-a-url',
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
      const exactRead = launchpad.feeds.readUrl(value)

      expect(launchpad.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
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

      expect(launchpad.feeds.getFeedUrl('project-announcements', { values: value })).toBe(expected)
    })

    it('should return undefined for the project announcements feed without a project', () => {
      const value = {}

      expect(launchpad.feeds.getFeedUrl('project-announcements', { values: value })).toBeUndefined()
    })

    it('should build the site latest bugs feed', () => {
      const expected = 'http://feeds.launchpad.net/bugs/latest-bugs.atom'

      expect(launchpad.feeds.getFeedUrl('bugs')).toBe(expected)
    })

    it('should build the latest bugs feed of a project', () => {
      const value = { project: 'example' }
      const expected = 'http://feeds.launchpad.net/example/latest-bugs.atom'

      expect(launchpad.feeds.getFeedUrl('project-bugs', { values: value })).toBe(expected)
    })

    it('should build the latest bugs feed of a person', () => {
      const value = { username: 'example' }
      const expected = 'http://feeds.launchpad.net/~example/latest-bugs.atom'

      expect(launchpad.feeds.getFeedUrl('person-bugs', { values: value })).toBe(expected)
    })

    it('should build the latest bugs feed of a source package', () => {
      const value = {
        distribution: 'example',
        sourcePackage: 'package',
      }
      const expected = 'http://feeds.launchpad.net/example/+source/package/latest-bugs.atom'

      expect(launchpad.feeds.getFeedUrl('package-bugs', { values: value })).toBe(expected)
    })

    it('should build the feed of a bug', () => {
      const value = { bugId: '123' }
      const expected = 'http://feeds.launchpad.net/bugs/123/bug.atom'

      expect(launchpad.feeds.getFeedUrl('bug', { values: value })).toBe(expected)
    })

    it('should return undefined for the feed of a bug whose id is not digits', () => {
      const value = { bugId: 'bugtrackers' }

      expect(launchpad.feeds.getFeedUrl('bug', { values: value })).toBeUndefined()
    })

    it('should build the feed of a project branch', () => {
      const value = {
        owner: 'example',
        project: 'project',
        branch: 'trunk',
      }
      const expected = 'http://feeds.launchpad.net/~example/project/trunk/branch.atom'

      expect(launchpad.feeds.getFeedUrl('branch', { values: value })).toBe(expected)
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

      expect(launchpad.feeds.getFeedUrl('branch', { values: value })).toBe(expected)
    })

    it('should build the branches feed of a project', () => {
      const value = { project: 'example' }
      const expected = 'http://feeds.launchpad.net/example/branches.atom'

      expect(launchpad.feeds.getFeedUrl('project-branches', { values: value })).toBe(expected)
    })

    it('should build the branches feed of a person', () => {
      const value = { username: 'example' }
      const expected = 'http://feeds.launchpad.net/~example/branches.atom'

      expect(launchpad.feeds.getFeedUrl('person-branches', { values: value })).toBe(expected)
    })

    it('should build the revisions feed of a project', () => {
      const value = { project: 'example' }
      const expected = 'http://feeds.launchpad.net/example/revisions.atom'

      expect(launchpad.feeds.getFeedUrl('project-revisions', { values: value })).toBe(expected)
    })

    it('should build the revisions feed of a person', () => {
      const value = { username: 'example' }
      const expected = 'http://feeds.launchpad.net/~example/revisions.atom'

      expect(launchpad.feeds.getFeedUrl('person-revisions', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the bug feed with its hint', () => {
      const value = { bugId: '123' }
      const expected: FeedEntry = {
        uri: 'http://feeds.launchpad.net/bugs/123/bug.atom',
        hint: { key: 'launchpad:bug' },
      }

      expect(launchpad.feeds.getFeedEntry('bug', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should keep %s', (value) => {
      const exactRead = launchpad.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [launchpad])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a project page', () => {
      const value = 'https://launchpad.net/example'

      expect(getMainFeedUrl(value, [launchpad])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = launchpad.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(launchpad.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://bugs.launchpad.net/ubuntu/+Bug/1'
      const page = launchpad.pages.readUrl(value)

      expect(page?.key).toBe('bug')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = launchpad.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
