import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry, FeedHint } from '../../types.js'
import { redmine } from './redmine.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.plan.io/news.atom', { key: 'redmine:news' }],
  ['http://example.plan.io/news.atom', { key: 'redmine:news' }],
  ['https://example.plan.io/projects/acme/news.atom', { key: 'redmine:project-news' }],
  ['https://example.plan.io/activity.atom', { key: 'redmine:activity' }],
  ['https://example.plan.io/projects/acme/activity.atom', { key: 'redmine:project-activity' }],
  ['https://example.plan.io/activity.atom?user_id=42', { key: 'redmine:user-activity' }],
  [
    'https://example.plan.io/projects/acme/activity.atom?user_id=42',
    { key: 'redmine:project-user-activity' },
  ],
  ['https://example.plan.io/projects.atom', { key: 'redmine:projects' }],
  ['https://example.plan.io/issues.atom', { key: 'redmine:issues' }],
  ['https://example.plan.io/issues.atom?key=0123abcd', { key: 'redmine:issues' }],
  [
    'https://example.plan.io/projects/acme/issues.atom?sort=id%3Adesc',
    { key: 'redmine:project-issues' },
  ],
  ['https://example.plan.io/issues.atom?per_page=50&sort=id%3Adesc', { key: 'redmine:issues' }],
  [
    'https://example.plan.io/issues.atom?query_id=17&sort=updated_on%3Adesc',
    { key: 'redmine:filtered-issues' },
  ],
  [
    'https://example.plan.io/issues.atom?set_filter=1&f%5B%5D=status_id&op%5Bstatus_id%5D=c',
    { key: 'redmine:filtered-issues' },
  ],
  ['https://example.planio.com/issues.atom?set_filter=1', { key: 'redmine:issues' }],
  ['https://example.plan.io/projects/acme/issues.atom', { key: 'redmine:project-issues' }],
  [
    'https://example.plan.io/projects/acme/issues.atom?set_filter=1&tracker_id=1',
    { key: 'redmine:project-filtered-issues' },
  ],
  ['https://example.plan.io/issues/12345.atom', { key: 'redmine:issue' }],
  ['https://example.planio.com/issues/12345.atom', { key: 'redmine:issue' }],
  ['https://example.plan.io/projects/acme/boards/2.atom', { key: 'redmine:board' }],
  [
    'https://example.plan.io/projects/acme/repository/main/revisions.atom',
    { key: 'redmine:revisions' },
  ],
  [
    'https://example.plan.io/projects/acme/repository/main/changes.atom',
    { key: 'redmine:changes' },
  ],
  [
    'https://example.plan.io/projects/acme/repository/main/changes.atom?rev=a1b2c3d4',
    { key: 'redmine:changes' },
  ],
  ['https://example.plan.io/projects/acme/boards.atom', { key: 'redmine:boards' }],
]

describe('redmine', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(redmine, [value, expected], false)
    })

    it('should return the hint of a filtered issues feed on any host', () => {
      const value = 'https://tracker.example.org/projects/acme/issues.atom?tracker_id=1'
      const options = { isAnyHost: true }
      const expected: FeedHint = { key: 'redmine:project-filtered-issues' }

      expect(redmine.getFeedHint(value, options)).toEqual(expected)
    })

    it('should return undefined for a page on a site subdomain', () => {
      const value = 'https://example.plan.io/projects/acme/news'

      expect(redmine.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed of another module', () => {
      const value = 'https://example.plan.io/projects/acme/wiki.atom'

      expect(redmine.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/news.atom'

      expect(redmine.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a forums feed on a custom domain', () => {
      const value = 'https://example.com/projects/acme/boards.atom'

      expect(redmine.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the plan.io apex', () => {
      const value = 'https://plan.io/news.atom'

      expect(redmine.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the planio.com apex', () => {
      const value = 'https://planio.com/issues/12345.atom'

      expect(redmine.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.plan.io/news.atom'

      expect(redmine.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://a.example.plan.io/news.atom'

      expect(redmine.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an issue feed whose id is not digits', () => {
      const value = 'https://example.plan.io/issues/gantt.atom'

      expect(redmine.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user activity feed whose user id is not digits', () => {
      const value = 'https://example.plan.io/activity.atom?user_id=alice'

      expect(redmine.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a project user activity feed whose user id is not digits', () => {
      const value = 'https://example.plan.io/projects/acme/activity.atom?user_id=alice'

      expect(redmine.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a forum feed whose id is not digits', () => {
      const value = 'https://example.plan.io/projects/acme/boards/general.atom'

      expect(redmine.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the site news feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/news.atom'

      expect(redmine.getFeedUrl('news', { values: value })).toBe(expected)
    })

    it('should build the site news feed of an install under a sub-path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['redmine'],
      }
      const expected = 'https://example.com/redmine/news.atom'

      expect(redmine.getFeedUrl('news', { values: value })).toBe(expected)
    })

    it('should build the news feed of a project', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        project: 'acme',
      }
      const expected = 'https://example.com/projects/acme/news.atom'

      expect(redmine.getFeedUrl('project-news', { values: value })).toBe(expected)
    })

    it('should build the site activity feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/activity.atom'

      expect(redmine.getFeedUrl('activity', { values: value })).toBe(expected)
    })

    it('should build the activity feed of a user', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        userId: '42',
      }
      const expected = 'https://example.com/activity.atom?user_id=42'

      expect(redmine.getFeedUrl('user-activity', { values: value })).toBe(expected)
    })

    it('should build the activity feed of a project', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        project: 'acme',
      }
      const expected = 'https://example.com/projects/acme/activity.atom'

      expect(redmine.getFeedUrl('project-activity', { values: value })).toBe(expected)
    })

    it('should build the activity feed of a user in a project', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        project: 'acme',
        userId: '42',
      }
      const expected = 'https://example.com/projects/acme/activity.atom?user_id=42'

      expect(redmine.getFeedUrl('project-user-activity', { values: value })).toBe(expected)
    })

    it('should build the projects feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/projects.atom'

      expect(redmine.getFeedUrl('projects', { values: value })).toBe(expected)
    })

    it('should build the site issues feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/issues.atom'

      expect(redmine.getFeedUrl('issues', { values: value })).toBe(expected)
    })

    it('should build the issues feed of a project', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        project: 'acme',
      }
      const expected = 'https://example.com/projects/acme/issues.atom'

      expect(redmine.getFeedUrl('project-issues', { values: value })).toBe(expected)
    })

    it('should build the feed of an issue', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        issueId: '12345',
      }
      const expected = 'https://example.com/issues/12345.atom'

      expect(redmine.getFeedUrl('issue', { values: value })).toBe(expected)
    })

    it('should build the feed of a forum', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        project: 'acme',
        boardId: '2',
      }
      const expected = 'https://example.com/projects/acme/boards/2.atom'

      expect(redmine.getFeedUrl('board', { values: value })).toBe(expected)
    })

    it('should return undefined for the feed of an issue whose id is not digits', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        issueId: 'gantt',
      }

      expect(redmine.getFeedUrl('issue', { values: value })).toBeUndefined()
    })

    it('should return undefined for the activity feed of a user whose id is not digits', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        userId: 'alice',
      }

      expect(redmine.getFeedUrl('user-activity', { values: value })).toBeUndefined()
    })

    it('should return undefined for the feed of a forum whose id is not digits', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        project: 'acme',
        boardId: 'general',
      }

      expect(redmine.getFeedUrl('board', { values: value })).toBeUndefined()
    })

    it('should build the forums feed of a project', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        project: 'acme',
      }
      const expected = 'https://example.com/projects/acme/boards.atom'

      expect(redmine.getFeedUrl('boards', { values: value })).toBe(expected)
    })

    it('should build the revisions feed of a repository', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        project: 'acme',
        repository: 'main',
      }
      const expected = 'https://example.com/projects/acme/repository/main/revisions.atom'

      expect(redmine.getFeedUrl('revisions', { values: value })).toBe(expected)
    })

    it('should build the changes feed of a repository', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        project: 'acme',
        repository: 'main',
      }
      const expected = 'https://example.com/projects/acme/repository/main/changes.atom'

      expect(redmine.getFeedUrl('changes', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the news feed of a project with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        project: 'acme',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/projects/acme/news.atom',
        hint: { key: 'redmine:project-news' },
      }

      expect(redmine.getFeedEntry('project-news', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the site news feed at the origin of a site subdomain page', () => {
      const value = 'https://example.plan.io/projects/acme'
      const expected = 'https://example.plan.io/news.atom'
      const pageFeeds = redmine.forSite(value)

      expect(pageFeeds?.getFeedUrl('news')).toBe(expected)
    })

    it('should build the project news feed at the origin of a custom domain page', () => {
      const value = 'https://example.org/projects/acme'
      const params = { project: 'acme' }
      const expected = 'https://example.org/projects/acme/news.atom'
      const pageFeeds = redmine.forSite(value)

      expect(pageFeeds?.getFeedUrl('project-news', { values: params })).toBe(expected)
    })

    it('should build the project news feed under a root passed for a page', () => {
      const value = 'https://example.org/redmine/projects/acme'
      const params = {
        scheme: 'https',
        host: 'example.org',
        base: ['redmine'],
        project: 'acme',
      }
      const expected = 'https://example.org/redmine/projects/acme/news.atom'
      const pageFeeds = redmine.forSite(value)

      expect(pageFeeds?.getFeedUrl('project-news', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep an http feed on a site subdomain', () => {
      const value = 'http://example.plan.io/news.atom'

      expect(redmine.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a feed on planio.com, which is no alias of plan.io', () => {
      const value = 'https://example.planio.com/news.atom'

      expect(redmine.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a user activity feed already on its main URL', () => {
      const value = 'https://example.plan.io/projects/acme/activity.atom?user_id=42'

      expect(redmine.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/news.atom'

      expect(redmine.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for an http issue feed whose id is not digits', () => {
      const value = 'http://example.plan.io/issues/gantt.atom'

      expect(redmine.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for an http user activity feed whose user id is not digits', () => {
      const value = 'http://example.plan.io/activity.atom?user_id=alice'

      expect(redmine.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for an http forum feed whose id is not digits', () => {
      const value = 'http://example.plan.io/projects/acme/boards/general.atom'

      expect(redmine.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
