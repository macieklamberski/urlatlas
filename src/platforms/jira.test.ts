import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { jira } from './jira.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://acme.atlassian.net/activity?key=ABC', { key: 'jira:project' }],
  ['https://acme.atlassian.net/plugins/servlet/streams?key=ABC', { key: 'jira:project' }],
  [
    'https://acme.atlassian.net/plugins/servlet/streams?key=ABC&maxResults=10',
    { key: 'jira:project' },
  ],
  ['https://acme.atlassian.net/activity', { key: 'jira:site' }],
  ['https://acme.atlassian.net/plugins/servlet/streams', { key: 'jira:site' }],
  [
    'https://acme.atlassian.net/si/jira.issueviews:issue-xml/ABC-12/ABC-12.xml',
    { key: 'jira:issue', format: 'rss' },
  ],
  [
    'http://acme.atlassian.net/si/jira.issueviews:issue-xml/ABC-12/ABC-12.xml',
    { key: 'jira:issue', format: 'rss' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://acme.atlassian.net/plugins/servlet/streams?key=ABC',
    'https://acme.atlassian.net/activity?key=ABC',
  ],
  [
    'https://acme.atlassian.net/plugins/servlet/streams?key=ABC&maxResults=10',
    'https://acme.atlassian.net/activity?key=ABC&maxResults=10',
  ],
  ['https://acme.atlassian.net/plugins/servlet/streams', 'https://acme.atlassian.net/activity'],
]

const feedLeftAloneUrls = ['https://acme.atlassian.net/plugins/servlet/streams/?key=ABC']

const feedMainValues: Array<string> = [
  'https://acme.atlassian.net/activity?key=ABC',
  'https://acme.atlassian.net/activity',
  'https://acme.atlassian.net/si/jira.issueviews:issue-xml/ABC-12/ABC-12.xml',
]

const pageCases: Array<PageCase> = [
  [
    'https://example.atlassian.net/browse/ABC-1',
    'cloud',
    { tenant: 'example', domain: 'atlassian.net', scheme: 'https' },
  ],
  [
    'https://example.atlassian.net/jira/software/projects/ABC',
    'cloud',
    {
      tenant: 'example',
      domain: 'atlassian.net',
      scheme: 'https',
    },
  ],
  [
    'https://example.atlassian.net/wiki/spaces/DOCS',
    'cloud',
    { tenant: 'example', domain: 'atlassian.net', scheme: 'https' },
  ],
  [
    'https://example.atlassian.net/Wiki/spaces/DOCS',
    'cloud',
    { tenant: 'example', domain: 'atlassian.net', scheme: 'https' },
  ],
  [
    'https://example.atlassian.net/Browse/ABC-1',
    'cloud',
    { tenant: 'example', domain: 'atlassian.net', scheme: 'https' },
  ],
  [
    'https://example.atlassian.net/jira/software/projects/ABC/boards/1',
    'cloud',
    {
      tenant: 'example',
      domain: 'atlassian.net',
      scheme: 'https',
    },
  ],
  [
    'https://example.atlassian.net/',
    'cloud',
    { tenant: 'example', domain: 'atlassian.net', scheme: 'https' },
  ],
  [
    'http://example.atlassian.net/browse/ABC-1',
    'cloud',
    { tenant: 'example', domain: 'atlassian.net', scheme: 'http' },
  ],
  [
    'https://carolsoft.atlassian.net/plugins/servlet/streams?key=XWS',
    'cloud',
    {
      tenant: 'carolsoft',
      domain: 'atlassian.net',
      scheme: 'https',
    },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.atlassian.net/browse/ABC-1',
  'https://a.b.atlassian.net/browse/ABC-1',
  'https://jira.example.org/browse/ABC-1',
  'https://jira.example.org/projects/ABC',
  'https://jira.example.org/Projects/ABC',
  'https://example.org/jira',
  'https://example.org/Jira',
  'https://code.example.org/projects/ABC/repos/app',
  'https://wiki.example.org/display/DOCS',
  'https://jira.example.org/secure/Dashboard.jspa',
  'https://example.org/jira/browse/ABC-1',
  'not-a-url',
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.atlassian.net/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://example.atlassian.net/jira/software/projects/ABC',
    'project',
    { a: 'jira', b: 'software', key: 'ABC', scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://www.atlassian.net/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'www.atlassian.net' },
  ],
  [
    'https://a.b.atlassian.net/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'a.b.atlassian.net' },
  ],
  [
    'https://example.atlassian.net/wiki/spaces/DOCS',
    'confluence',
    { scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://jira.example.org/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'jira.example.org' },
  ],
  [
    'https://jira.example.org/projects/ABC',
    'project',
    { key: 'ABC', scheme: 'https', host: 'jira.example.org' },
  ],
  ['https://example.org/jira', 'app', { scheme: 'https', host: 'example.org' }],
  [
    'https://code.example.org/projects/ABC/repos/app',
    'repos',
    { key: 'ABC', scheme: 'https', host: 'code.example.org' },
  ],
  ['https://wiki.example.org/display/DOCS', 'site', { scheme: 'https', host: 'wiki.example.org' }],
  [
    'https://jira.example.org/secure/Dashboard.jspa',
    'app',
    { scheme: 'https', host: 'jira.example.org' },
  ],
  [
    'https://example.atlassian.net/jira/software/projects/ABC/boards/1',
    'project',
    {
      a: 'jira',
      b: 'software',
      key: 'ABC',
      scheme: 'https',
      host: 'example.atlassian.net',
    },
  ],
  [
    'https://example.org/jira/browse/ABC-1',
    'issue',
    { a: 'jira', key: 'ABC', number: '1', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.atlassian.net/', 'site', { scheme: 'https', host: 'example.atlassian.net' }],
  [
    'http://example.atlassian.net/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'http', host: 'example.atlassian.net' },
  ],
  [
    'https://carolsoft.atlassian.net/plugins/servlet/streams?key=XWS',
    'site',
    { scheme: 'https', host: 'carolsoft.atlassian.net' },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://example.atlassian.net/Wiki/spaces/DOCS',
    'confluence',
    { scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://jira.example.org/Projects/ABC',
    'project',
    { key: 'ABC', scheme: 'https', host: 'jira.example.org' },
  ],
  ['https://example.org/Jira', 'app', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.atlassian.net/Browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'example.atlassian.net' },
  ],
]

const rootPageCases: Array<PageCase> = [
  [
    'https://example.atlassian.net/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://example.atlassian.net/jira/software/projects/ABC',
    'project',
    { a: 'jira', b: 'software', key: 'ABC', scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://www.atlassian.net/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'www.atlassian.net' },
  ],
  [
    'https://a.b.atlassian.net/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'a.b.atlassian.net' },
  ],
  [
    'https://example.atlassian.net/wiki/spaces/DOCS',
    'confluence',
    { scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://jira.example.org/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'jira.example.org' },
  ],
  [
    'https://jira.example.org/projects/ABC',
    'project',
    { key: 'ABC', scheme: 'https', host: 'jira.example.org' },
  ],
  ['https://example.org/jira', 'app', { scheme: 'https', host: 'example.org' }],
  [
    'https://code.example.org/projects/ABC/repos/app',
    'repos',
    { key: 'ABC', scheme: 'https', host: 'code.example.org' },
  ],
  ['https://wiki.example.org/display/DOCS', 'site', { scheme: 'https', host: 'wiki.example.org' }],
  [
    'https://jira.example.org/secure/Dashboard.jspa',
    'app',
    { scheme: 'https', host: 'jira.example.org' },
  ],
  [
    'https://example.atlassian.net/jira/software/projects/ABC/boards/1',
    'project',
    {
      a: 'jira',
      b: 'software',
      key: 'ABC',
      scheme: 'https',
      host: 'example.atlassian.net',
    },
  ],
  [
    'https://example.org/jira/browse/ABC-1',
    'issue',
    { a: 'jira', key: 'ABC', number: '1', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.atlassian.net/', 'site', { scheme: 'https', host: 'example.atlassian.net' }],
  [
    'http://example.atlassian.net/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'http', host: 'example.atlassian.net' },
  ],
  [
    'https://carolsoft.atlassian.net/plugins/servlet/streams?key=XWS',
    'site',
    { scheme: 'https', host: 'carolsoft.atlassian.net' },
  ],
]

const edgeRootPageCases: Array<PageCase> = [
  [
    'https://example.atlassian.net/Wiki/spaces/DOCS',
    'confluence',
    { scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://jira.example.org/Projects/ABC',
    'project',
    { key: 'ABC', scheme: 'https', host: 'jira.example.org' },
  ],
  ['https://example.org/Jira', 'app', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.atlassian.net/Browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'example.atlassian.net' },
  ],
]

describe('jira', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = jira.feeds.readUrl(value)

      expect(jira.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return the site hint for an empty key', () => {
      const value = 'https://acme.atlassian.net/activity?key='
      const expected: FeedHint = { key: 'jira:site' }

      expect(jira.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for an issue page', () => {
      const value = 'https://acme.atlassian.net/browse/ABC-1'

      expect(jira.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a Confluence feed on a Cloud site', () => {
      const value = 'https://acme.atlassian.net/wiki/plugins/servlet/streams?key=DOCS'

      expect(jira.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a Confluence activity feed on a Cloud site', () => {
      const value = 'https://acme.atlassian.net/wiki/activity'

      expect(jira.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.atlassian.net/plugins/servlet/streams'

      expect(jira.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://atlassian.net/activity'

      expect(jira.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://a.acme.atlassian.net/plugins/servlet/streams'

      expect(jira.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a Data Center feed', () => {
      const value = 'https://jira.example.org/plugins/servlet/streams?key=ABC'

      expect(jira.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a Data Center activity feed', () => {
      const value = 'https://jira.example.org/activity'

      expect(jira.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the hint of an issue key in lowercase with an underscore', () => {
      const value = 'https://acme.atlassian.net/si/jira.issueviews:issue-xml/abc_2-7/abc_2-7.xml'
      const expected: FeedHint = { key: 'jira:issue', format: 'rss' }

      expect(jira.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the hint of an issue key of one letter', () => {
      const value = 'https://acme.atlassian.net/si/jira.issueviews:issue-xml/A-12/A-12.xml'
      const expected: FeedHint = { key: 'jira:issue', format: 'rss' }

      expect(jira.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for an issue key without an issue number', () => {
      const value = 'https://acme.atlassian.net/si/jira.issueviews:issue-xml/ABC/ABC.xml'

      expect(jira.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [jira])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = jira.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [jira])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainValues)('should keep the main URL %s', (value) => {
      const exactRead = jira.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [jira])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a Data Center feed', () => {
      const value = 'https://jira.example.org/plugins/servlet/streams?key=ABC'

      expect(getMainFeedUrl(value, [jira])).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the project feed under a base', () => {
      const value = jira.feeds.getFeedUrl('project', {
        values: {
          scheme: 'https',
          host: 'jira.example.org',
          key: 'ABC',
        },
      })
      const expected = 'https://jira.example.org/activity?key=ABC'

      expect(value).toBe(expected)
    })

    it('should encode an ampersand in a project key', () => {
      const value = jira.feeds.getFeedUrl('project', {
        values: {
          scheme: 'https',
          host: 'jira.example.org',
          key: 'A&B',
        },
      })
      const expected = 'https://jira.example.org/activity?key=A%26B'

      expect(value).toBe(expected)
    })

    it('should build the site feed under a base with a context path', () => {
      const value = jira.feeds.getFeedUrl('site', {
        values: {
          scheme: 'https',
          host: 'example.org',
          base: ['jira'],
        },
      })
      const expected = 'https://example.org/jira/activity'

      expect(value).toBe(expected)
    })

    it('should build the issue feed under a base with a context path', () => {
      const value = jira.feeds.getFeedUrl('issue', {
        values: {
          scheme: 'https',
          host: 'example.org',
          base: ['jira'],
          key: 'ABC',
          number: '1',
        },
      })
      const expected = 'https://example.org/jira/si/jira.issueviews:issue-xml/ABC-1/ABC-1.xml'

      expect(value).toBe(expected)
    })

    it('should return undefined for a project feed without a host', () => {
      const value = jira.feeds.getFeedUrl('project', { values: { key: 'ABC' } })

      expect(value).toBeUndefined()
    })

    it('should return undefined for a project feed with an empty key', () => {
      const value = jira.feeds.getFeedUrl('project', {
        values: {
          scheme: 'https',
          host: 'jira.example.org',
          key: '',
        },
      })

      expect(value).toBeUndefined()
    })

    it('should return undefined for an issue key without an issue number', () => {
      const value = jira.feeds.getFeedUrl('issue', {
        values: {
          scheme: 'https',
          host: 'jira.example.org',
          key: 'ABC',
        },
      })

      expect(value).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the issue feed with its rss hint', () => {
      const params = {
        scheme: 'https',
        host: 'jira.example.org',
        key: 'ABC',
        number: '1',
      }
      const value = jira.feeds.getFeedEntry('issue', { values: params, format: 'rss' })
      const expected: FeedEntry = {
        uri: 'https://jira.example.org/si/jira.issueviews:issue-xml/ABC-1/ABC-1.xml',
        hint: { key: 'jira:issue', format: 'rss' },
      }

      expect(value).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should list the streams servlet spelling of a project feed', () => {
      const value = jira.feeds.getFeedSpellings('project', {
        values: {
          scheme: 'https',
          host: 'jira.example.org',
          key: 'ABC',
        },
      })
      const expected: FeedSpellings = {
        uri: [
          'https://jira.example.org/activity?key=ABC',
          'https://jira.example.org/plugins/servlet/streams?key=ABC',
        ],
        hint: { key: 'jira:project' },
      }

      expect(value).toEqual(expected)
    })

    it('should list the streams servlet spelling of a site feed', () => {
      const value = jira.feeds.getFeedSpellings('site', {
        values: {
          scheme: 'https',
          host: 'jira.example.org',
        },
      })
      const expected: FeedSpellings = {
        uri: [
          'https://jira.example.org/activity',
          'https://jira.example.org/plugins/servlet/streams',
        ],
        hint: { key: 'jira:site' },
      }

      expect(value).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the site feed at the origin of a Cloud page', () => {
      const value = 'https://acme.atlassian.net/browse/ABC-1'
      const expected = 'https://acme.atlassian.net/activity'
      const feedUrl = jira.feeds.forSite(value)?.getFeedUrl('site')

      expect(feedUrl).toBe(expected)
    })

    it('should build the project feed at the origin of a Cloud page', () => {
      const value = 'https://acme.atlassian.net/browse/ABC-1'
      const expected = 'https://acme.atlassian.net/activity?key=ABC'
      const feedUrl = jira.feeds.forSite(value)?.getFeedUrl('project', { values: { key: 'ABC' } })

      expect(feedUrl).toBe(expected)
    })

    it('should build the issue feed at the origin of a Cloud page', () => {
      const value = 'https://acme.atlassian.net/browse/ABC-1'
      const expected = 'https://acme.atlassian.net/si/jira.issueviews:issue-xml/ABC-1/ABC-1.xml'
      const feedUrl = jira.feeds
        .forSite(value)
        ?.getFeedUrl('issue', { values: { key: 'ABC', number: '1' } })

      expect(feedUrl).toBe(expected)
    })

    it('should build under the scheme of an http Cloud page', () => {
      const value = 'http://acme.atlassian.net/browse/ABC-1'
      const expected = 'http://acme.atlassian.net/activity?key=ABC'
      const feedUrl = jira.feeds.forSite(value)?.getFeedUrl('project', { values: { key: 'ABC' } })

      expect(feedUrl).toBe(expected)
    })

    it('should build at the origin of a Data Center page', () => {
      const value = 'https://jira.example.org/browse/ABC-1'
      const expected = 'https://jira.example.org/activity?key=ABC'
      const feedUrl = jira.feeds.forSite(value)?.getFeedUrl('project', { values: { key: 'ABC' } })

      expect(feedUrl).toBe(expected)
    })

    it('should build under a base given over the origin of the page', () => {
      const value = 'https://example.org/jira/browse/ABC-1'
      const params = {
        scheme: 'https',
        host: 'example.org',
        base: ['jira'],
      }
      const expected = 'https://example.org/jira/activity'
      const feedUrl = jira.feeds.forSite(value)?.getFeedUrl('site', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should build at the origin of the page for a base left undefined', () => {
      const value = 'https://acme.atlassian.net/browse/ABC-1'
      const expected = 'https://acme.atlassian.net/activity'
      const feedUrl = jira.feeds.forSite(value)?.getFeedUrl('site', { values: { base: undefined } })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = jira.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(jira.pages.readUrl(value)).toBeUndefined()
    })

    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = jira.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(rootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        const options = { base: [] }
        const page: UrlMatch<string, UrlRow> | undefined = jira.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
        expect(page?.isLenientMatch).not.toBe(true)
      },
    )

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.atlassian.net/Browse/ABC-1'
      const options = { isAnyHost: true }
      const page = jira.pages.readUrl(value, options)

      expect(page?.key).toBe('issue')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgeAnyHostPageCases)(
        'should read %s as the %s page on any host',
        (value, key, params) => {
          const options = { isAnyHost: true }
          const page: UrlMatch<string, UrlRow> | undefined = jira.pages.readUrl(value, options)

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )

      it.each(edgeRootPageCases)(
        'should read %s as the %s page under its origin',
        (value, key, params) => {
          const options = { base: [] }
          const page: UrlMatch<string, UrlRow> | undefined = jira.pages.readUrl(value, options)

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )
    })
  })
})
