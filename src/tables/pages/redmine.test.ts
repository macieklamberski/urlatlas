import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { redmine } from './redmine.js'

const pageCases: Array<PageCase> = [
  ['https://acme.plan.io/', 'home', { scheme: 'https', host: 'acme.plan.io' }],
  [
    'https://acme.plan.io/projects/app/issues',
    'project-issues',
    { project: 'app', scheme: 'https', host: 'acme.plan.io' },
  ],
  [
    'https://acme.plan.io/projects/app/activity',
    'project-activity',
    { project: 'app', scheme: 'https', host: 'acme.plan.io' },
  ],
  [
    'https://acme.plan.io/projects/app/boards/3/topics/9',
    'board',
    { project: 'app', boardId: '3', scheme: 'https', host: 'acme.plan.io' },
  ],
  [
    'https://acme.plan.io/projects/app/repository/main/revisions',
    'repository',
    { project: 'app', scheme: 'https', host: 'acme.plan.io' },
  ],
  [
    'https://acme.plan.io/projects/app/wiki',
    'project',
    { project: 'app', scheme: 'https', host: 'acme.plan.io' },
  ],
  [
    'https://acme.plan.io/projects/app/issues/new',
    'project',
    { project: 'app', scheme: 'https', host: 'acme.plan.io' },
  ],
  [
    'https://acme.plan.io/projects/app/boards/general',
    'project',
    { project: 'app', scheme: 'https', host: 'acme.plan.io' },
  ],
  [
    'https://acme.plan.io/issues/42',
    'issue',
    { issueId: '42', scheme: 'https', host: 'acme.plan.io' },
  ],
  [
    'https://acme.plan.io/issues/42/edit',
    'issue',
    { issueId: '42', scheme: 'https', host: 'acme.plan.io' },
  ],
  ['https://acme.plan.io/users/7', 'user', { userId: '7', scheme: 'https', host: 'acme.plan.io' }],
  ['https://acme.plan.io/projects', 'projects', { scheme: 'https', host: 'acme.plan.io' }],
  ['https://acme.plan.io/issues', 'issues', { scheme: 'https', host: 'acme.plan.io' }],
  ['https://acme.plan.io/news', 'news', { scheme: 'https', host: 'acme.plan.io' }],
  ['https://acme.plan.io/activity', 'activity', { scheme: 'https', host: 'acme.plan.io' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://acme.plan.io/Projects/app/News/',
    'project-news',
    { project: 'app', scheme: 'https', host: 'acme.plan.io' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://acme.plan.io/issues/latest',
  'https://acme.plan.io/users/7/edit',
]

const feedPageCases: Array<PageCase> = [
  [
    'https://example.plan.io/projects/acme/issues.atom',
    'project-issues',
    {
      host: 'example.plan.io',
      project: 'acme',
      scheme: 'https',
    },
  ],
  [
    'https://example.plan.io/projects/acme/news.atom',
    'project-news',
    {
      host: 'example.plan.io',
      project: 'acme',
      scheme: 'https',
    },
  ],
  [
    'https://example.plan.io/projects/acme/activity.atom',
    'project-activity',
    {
      host: 'example.plan.io',
      project: 'acme',
      scheme: 'https',
    },
  ],
  [
    'https://example.plan.io/projects/acme/activity.atom?user_id=42',
    'project-activity',
    {
      host: 'example.plan.io',
      project: 'acme',
      userId: '42',
      scheme: 'https',
    },
  ],
  [
    'https://example.plan.io/projects/acme/boards/3.atom',
    'board',
    {
      host: 'example.plan.io',
      project: 'acme',
      boardId: '3',
      scheme: 'https',
    },
  ],
  [
    'https://example.plan.io/issues/12.atom',
    'issue',
    {
      host: 'example.plan.io',
      issueId: '12',
      scheme: 'https',
    },
  ],
  [
    'https://example.plan.io/activity.atom?user_id=42',
    'user',
    {
      host: 'example.plan.io',
      userId: '42',
      scheme: 'https',
    },
  ],
  [
    'https://example.plan.io/projects.atom',
    'projects',
    { host: 'example.plan.io', scheme: 'https' },
  ],
  ['https://example.plan.io/issues.atom', 'issues', { host: 'example.plan.io', scheme: 'https' }],
  ['https://example.plan.io/news.atom', 'news', { host: 'example.plan.io', scheme: 'https' }],
  [
    'https://example.plan.io/activity.atom',
    'activity',
    { host: 'example.plan.io', scheme: 'https' },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://example.plan.io/projects/acme/issues.atom',
    'https://example.plan.io/projects/acme/issues',
  ],
  ['https://example.plan.io/projects/acme/news.atom', 'https://example.plan.io/projects/acme/news'],
  [
    'https://example.plan.io/projects/acme/activity.atom',
    'https://example.plan.io/projects/acme/activity',
  ],
  [
    'https://example.plan.io/projects/acme/activity.atom?user_id=42',
    'https://example.plan.io/projects/acme/activity',
  ],
  [
    'https://example.plan.io/projects/acme/boards/3.atom',
    'https://example.plan.io/projects/acme/boards/3',
  ],
  ['https://example.plan.io/issues/12.atom', 'https://example.plan.io/issues/12'],
  ['https://example.plan.io/activity.atom?user_id=42', 'https://example.plan.io/users/42'],
  ['https://example.plan.io/projects.atom', 'https://example.plan.io/projects'],
  ['https://example.plan.io/issues.atom', 'https://example.plan.io/issues'],
  ['https://example.plan.io/news.atom', 'https://example.plan.io/news'],
  ['https://example.plan.io/activity.atom', 'https://example.plan.io/activity'],
  ['https://example.plan.io/issues.atom?key=abc123', 'https://example.plan.io/issues'],
  ['https://example.plan.io/news.atom?key=abc123', 'https://example.plan.io/news'],
  ['https://example.plan.io/activity.atom?key=abc123', 'https://example.plan.io/activity'],
  ['https://example.plan.io/projects.atom?key=abc123', 'https://example.plan.io/projects'],
  ['https://example.plan.io/issues/12.atom?key=abc123', 'https://example.plan.io/issues/12'],
  [
    'https://example.plan.io/projects/example/issues.atom?key=abc123',
    'https://example.plan.io/projects/example/issues',
  ],
  [
    'https://example.plan.io/projects/example/news.atom?key=abc123',
    'https://example.plan.io/projects/example/news',
  ],
  [
    'https://example.plan.io/projects/example/activity.atom?key=abc123',
    'https://example.plan.io/projects/example/activity',
  ],
  [
    'https://example.plan.io/projects/example/boards/3.atom?key=abc123',
    'https://example.plan.io/projects/example/boards/3',
  ],
  [
    'https://example.plan.io/issues.atom?status_id=open&key=abc123',
    'https://example.plan.io/issues',
  ],
  [
    'https://example.plan.io/issues.atom?status_id=open&amp;key=abc123',
    'https://example.plan.io/issues',
  ],
  [
    'https://example.plan.io/issues.atom?set_filter=1&#038;key=abc123',
    'https://example.plan.io/issues',
  ],
]

describe('redmine', () => {
  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(redmine, [value, key, params], false)
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(redmine, [value, expected], false)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(redmine, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(redmine.readUrl(value)).toBeUndefined()
  })

  it('should read the home link of an install in a folder as its root', () => {
    const value = 'https://example.com/redmine/'
    const options = { isAnyHost: true }
    const expected = {
      scheme: 'https',
      host: 'example.com',
      base: ['redmine'],
    }
    const page = redmine.readUrl(value, options)

    expect(page?.key).toBe('home')
    expect(page?.values).toEqual(expected)
  })

  it('should read a news item as the home page at the install root', () => {
    const value = 'https://example.com/news/165'
    const options = { isAnyHost: true }
    const expected = {
      newsId: '165',
      scheme: 'https',
      host: 'example.com',
    }
    const page = redmine.readUrl(value, options)

    expect(page?.key).toBe('home')
    expect(page?.values).toEqual(expected)
  })

  it('should read a version as the home page at the install root', () => {
    const value = 'https://example.com/versions/100'
    const options = { isAnyHost: true }
    const expected = {
      versionId: '100',
      scheme: 'https',
      host: 'example.com',
    }
    const page = redmine.readUrl(value, options)

    expect(page?.key).toBe('home')
    expect(page?.values).toEqual(expected)
  })

  it('should read a forum topic under a folder as the home page of that folder', () => {
    const value = 'https://example.com/redmine/boards/2/topics/72308'
    const options = { isAnyHost: true }
    const expected = {
      boardId: '2',
      topicId: '72308',
      scheme: 'https',
      host: 'example.com',
      base: ['redmine'],
    }
    const page = redmine.readUrl(value, options)

    expect(page?.key).toBe('home')
    expect(page?.values).toEqual(expected)
  })

  it('should read an issue under the root the home link names', () => {
    const value = 'https://example.com/redmine/issues/42'
    const options = { base: '/redmine' }
    const expected = {
      issueId: '42',
      scheme: 'https',
      host: 'example.com',
      base: ['redmine'],
    }
    const page = redmine.readUrl(value, options)

    expect(page?.values).toEqual(expected)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(redmine, [value, key, params], true)
    })
  })
})
