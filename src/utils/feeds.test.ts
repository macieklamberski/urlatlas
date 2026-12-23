import { describe, expect, it } from 'bun:test'
import { includesAnyOf } from 'trousse'
import { defineTable, type UrlValue, type UrlValues } from 'urlmason'
import type { FeedEntry, FeedHint, FeedSpellings, FeedUrlRow } from '../types.js'
import { defineFeedUrls, getMainFeedUrl, withFeedBuildHooks } from './feeds.js'
import { definePlatform } from './platforms.js'

const queryParamsRegex = /^(?:tag|page)(?:\[.*)?$/

const feeds = defineFeedUrls(
  'example',
  [
    { key: 'posts', main: 'https://www.example.com/{username}/feed.rss' },
    { key: 'posts', main: 'https://www.example.com/{username}/feed.atom', format: 'atom' },
    { key: 'board', main: 'https://www.example.com/{username}/{board}.rss' },
    { key: 'tag', main: 'https://feeds.example.com/rss.xml?q=tag:{tag}' },
    {
      key: 'search',
      main: 'https://feeds.example.com/rss.xml?type=item&q=by:{username} sort:time',
    },
    { key: 'blog', main: 'https://{username}.example.org/feed' },
    { key: 'site', main: 'https://{host}/feeds/site' },
    { key: 'journal', main: 'https://{username}.{domain}/journal/feed' },
    { key: 'site-feed', main: '{scheme}://{host}/feed' },
    { key: 'channel', main: 'https://www.example.com/feed/{channel}' },
    { key: 'channel', main: 'https://{subdomain}.example.org/feed' },
    { key: 'profile', main: 'https://www.example.com/-{username}/?rss' },
    { key: 'member', main: 'https://www.example.com/members/{username}?rss=' },
    { key: 'page', main: 'https://www.example.com/pages/{username}?rss&page={page}' },
    { key: 'handle', main: 'https://www.example.com/rss/@{username}' },
    { key: 'topic', main: 'https://www.example.com/topics/tag:{tag}/feed' },
  ],
  { hosts: { exact: ['example.com', 'www.example.com'], tenant: ['example.net', 'example.edu'] } },
)

const variantFeeds = defineFeedUrls('example', [
  { key: 'site', main: '{scheme}://{host}{/base*}/feed', format: 'rss' },
  { key: 'site', main: '{scheme}://{host}{/base*}/api/feed', format: 'rss', variant: 'api' },
])

const hintFeeds = defineFeedUrls('example', [
  { key: 'products', main: 'https://example.com/{shop}/products.rdf', format: 'rdf' },
  { key: 'videos', main: 'https://example.com/{username}/videos.xml' },
])

const wwwTenantTemplates = [
  { key: 'site', main: 'https://example.org/rss' },
  { key: 'blog', main: 'https://{username}.example.org/rss' },
  { key: 'journal', main: 'https://{username}.example.org/feed' },
  { key: 'videos', main: 'https://example.com/{username}/videos.xml' },
]

const wwwTenantFeeds = defineFeedUrls('example', wwwTenantTemplates, { isWwwTenant: true })

const wwwStrippedFeeds = defineFeedUrls('example', wwwTenantTemplates)

const wwwPrefixTemplates = [
  { key: 'blog', main: '{scheme}://{username}.{domain}/feed' },
  { key: 'site', main: 'https://{host}/feeds/site' },
]

const wwwPrefixFeeds = defineFeedUrls('example', wwwPrefixTemplates, {
  hosts: { tenant: ['example.net'] },
  lenient: { tenantWww: true },
})

const hostPatternFeeds = defineFeedUrls(
  'example',
  [{ key: 'profile', main: 'https://{host}/-{username}/feed' }],
  { hosts: { exact: ['example.org', /^example\.(?:com|co\.[a-z]{2}|[a-z]{2})$/] } },
)

const rootTemplates = [
  { key: 'latest', main: '{scheme}://{host}{/base*}/latest.rss' },
  { key: 'search', main: '{scheme}://{host}{/base*}/search.rss?q={query}' },
]

const rootFeeds = defineFeedUrls('example', rootTemplates, {
  hosts: { exact: ['example.com'], tenant: ['example.net'] },
})

const selfHostedRootFeeds = defineFeedUrls('example', rootTemplates)

const pathFeeds = defineFeedUrls(
  'example',
  [
    { key: 'tag', main: 'https://www.example.com/t/{tag}/feed' },
    { key: 'folder', main: 'https://www.example.com{/path*}/feed' },
    { key: 'search', main: 'https://www.example.com/c{/path*}.rss?q={query}' },
    { key: 'category', main: 'https://www.example.com/c{/path*}.rss' },
    { key: 'site', main: '{scheme}://{host}{/base*}/site{/path*}.rss' },
  ],
  { hosts: { exact: ['example.com', 'www.example.com'] } },
)

const directoryFeeds = defineFeedUrls('example', [
  { key: 'page', main: 'https://www.example.com/feed{/directory*}/' },
  { key: 'page', main: 'https://www.example.com/feed{/path*}' },
])

describe('defineFeedUrls', () => {
  describe('platform', () => {
    it('should return the name the table was defined under', () => {
      const expected = 'example'

      expect(feeds.platform).toBe(expected)
    })
  })

  describe('rows', () => {
    it('should return the rows it was given', () => {
      const expected: typeof directoryFeeds.rows = [
        { key: 'page', main: 'https://www.example.com/feed{/directory*}/' },
        { key: 'page', main: 'https://www.example.com/feed{/path*}' },
      ]

      expect(directoryFeeds.rows).toEqual(expected)
    })

    it('should name a URL as the same feed after the returned rows are reversed', () => {
      const feeds = defineFeedUrls('example', [
        { key: 'posts', main: 'https://example.com/feed' },
        { key: 'comments', main: 'https://example.com/comments/feed' },
      ])
      const value = 'https://example.com/comments/feed'
      const expected: FeedHint = { key: 'example:comments' }

      feeds.rows.reverse()

      expect(feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should name a URL as the same feed after the key of a returned row is edited', () => {
      const feeds = defineFeedUrls<FeedUrlRow>('example', [
        { key: 'posts', main: 'https://example.com/feed', format: 'rss' },
        { key: 'comments', main: 'https://example.com/comments/feed' },
      ])
      const value = 'https://example.com/feed'
      const expected: FeedHint = { key: 'example:posts', format: 'rss' }

      feeds.rows[0].key = 'comments'

      expect(feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should name the format of a feed after the format of a returned row is edited', () => {
      const feeds = defineFeedUrls<FeedUrlRow>('example', [
        { key: 'posts', main: 'https://example.com/feed', format: 'rss' },
        { key: 'comments', main: 'https://example.com/comments/feed' },
      ])
      const value = 'https://example.com/feed'
      const expected: FeedHint = { key: 'example:posts', format: 'rss' }

      feeds.rows[0].format = 'json'

      expect(feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should read no URL of a field no row type names', () => {
      const feeds = defineFeedUrls('example', [
        {
          key: 'posts',
          main: 'https://example.com/feed',
          // @ts-expect-error: A misspelled field fails the typecheck.
          alias: ['https://example.com/rss'],
        },
      ])
      const value = 'https://example.com/rss'

      expect(feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should write a path value into the template', () => {
      const value = feeds.getFeedUrl('posts', { values: { username: 'alice' } })
      const expected = 'https://www.example.com/alice/feed.rss'

      expect(value).toBe(expected)
    })

    it('should write https on a {scheme} row built from values with no scheme', () => {
      const value = feeds.getFeedUrl('site-feed', { values: { host: 'example.com' } })
      const expected = 'https://example.com/feed'

      expect(value).toBe(expected)
    })

    it('should write the scheme the table sets as its default', () => {
      const httpFeeds = defineFeedUrls(
        'example',
        [{ key: 'site-feed', main: '{scheme}://{host}/feed' }],
        { defaults: { scheme: 'http' } },
      )
      const value = httpFeeds.getFeedUrl('site-feed', { values: { host: 'example.com' } })
      const expected = 'http://example.com/feed'

      expect(value).toBe(expected)
    })

    it('should pick the template of the format', () => {
      const value = feeds.getFeedUrl('posts', { values: { username: 'alice' }, format: 'atom' })
      const expected = 'https://www.example.com/alice/feed.atom'

      expect(value).toBe(expected)
    })

    it('should return undefined for a format no row of the key has', () => {
      const value = { username: 'alice' }

      expect(feeds.getFeedUrl('posts', { values: value, format: 'json' })).toBeUndefined()
    })

    it('should pick the row of the variant among rows with the same placeholders', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/api/feed'
      const feedUrl = variantFeeds.getFeedUrl('site', {
        values: value,
        format: 'rss',
        variant: 'api',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should build the first row of the key without a variant', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed'

      expect(variantFeeds.getFeedUrl('site', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for a variant no row of the key has', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(variantFeeds.getFeedUrl('site', { values: value, variant: 'legacy' })).toBeUndefined()
    })

    it('should throw for an unknown key with a format', () => {
      const value = { username: 'alice' }
      // @ts-expect-error: A key the table does not hold fails the typecheck too.
      const throwing = () => feeds.getFeedUrl('unknown', { values: value, format: 'atom' })

      expect(throwing).toThrow('No row for unknown')
    })
  })

  describe('getFeedEntry', () => {
    const plurkFeeds = defineFeedUrls('example', [
      { key: 'plurks', main: 'https://www.example.com/{username}.xml' },
      { key: 'plurks', main: 'https://www.example.com/{username}.atom', format: 'atom' },
    ])

    it('should return the feed with its hint', () => {
      const value = plurkFeeds.getFeedEntry('plurks', { values: { username: 'alice' } })
      const expected: FeedEntry = {
        uri: 'https://www.example.com/alice.xml',
        hint: { key: 'example:plurks' },
      }

      expect(value).toEqual(expected)
    })

    it('should return undefined for a placeholder with no value', () => {
      const value = plurkFeeds.getFeedEntry('plurks')

      expect(value).toBeUndefined()
    })

    it('should return the feed of the format with the format in its hint', () => {
      const value = plurkFeeds.getFeedEntry('plurks', {
        values: { username: 'alice' },
        format: 'atom',
      })
      const expected: FeedEntry = {
        uri: 'https://www.example.com/alice.atom',
        hint: { key: 'example:plurks', format: 'atom' },
      }

      expect(value).toEqual(expected)
    })

    it('should return undefined for a format no row of the key has', () => {
      const value = { username: 'alice' }

      expect(plurkFeeds.getFeedEntry('plurks', { values: value, format: 'json' })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    const spellingFeeds = defineFeedUrls('example', [
      {
        key: 'posts',
        main: '{scheme}://{host}{/base*}/feed/',
        aliases: [
          '{scheme}://{host}{/base*}/?feed=rss',
          '{scheme}://{host}{/base*}/feed/rss2/',
          '{scheme}://{host}{/base*}/?feed=rss2',
        ],
      },
      {
        key: 'posts',
        main: '{scheme}://{host}{/base*}/feed/atom/',
        format: 'atom',
        aliases: ['{scheme}://{host}{/base*}/?feed=atom'],
      },
      {
        key: 'forum',
        main: '{scheme}://{host}{/base*}/forums/{forum}/index.rss',
        aliases: ['{scheme}://{host}{/base*}/f/{forum}/index.rss'],
      },
      {
        key: 'forum',
        main: '{scheme}://{host}{/base*}/forums/index.rss',
        aliases: ['{scheme}://{host}{/base*}/f/index.rss'],
      },
      {
        key: 'archive',
        main: '{scheme}://{host}{/base*}/feed/{id}/',
        aliases: [
          '{scheme}://{host}{/base*}/index.php/feed/',
          '{scheme}://{host}{/base*}/index.php/feed/{id}/',
        ],
      },
      { key: 'page', main: '{scheme}://{host}{/base*}/feed{/path*}/' },
    ])

    it('should return the main URL and its aliases in order', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.com/feed/',
          'https://example.com/?feed=rss',
          'https://example.com/feed/rss2/',
          'https://example.com/?feed=rss2',
        ],
        hint: { key: 'example:posts' },
      }

      expect(spellingFeeds.getFeedSpellings('posts', { values: value })).toEqual(expected)
    })

    it('should return the rows of the format with the format in its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedSpellings = {
        uri: ['https://example.com/feed/atom/', 'https://example.com/?feed=atom'],
        hint: { key: 'example:posts', format: 'atom' },
      }

      expect(spellingFeeds.getFeedSpellings('posts', { values: value, format: 'atom' })).toEqual(
        expected,
      )
    })

    it('should return one spelling as a string', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        path: 'archives/13',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/feed/archives/13/',
        hint: { key: 'example:page' },
      }

      expect(spellingFeeds.getFeedSpellings('page', { values: value })).toEqual(expected)
    })

    it('should return undefined when the values fill no row of the key', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(spellingFeeds.getFeedSpellings('page', { values: value })).toBeUndefined()
    })

    it('should return undefined for a format no row of the key has', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const spellings = spellingFeeds.getFeedSpellings('posts', { values: value, format: 'json' })

      expect(spellings).toBeUndefined()
    })
  })

  describe('getFeedHint', () => {
    it('should return the hint of a feed whose row names a format', () => {
      const value = 'https://example.com/alice/products.rdf'
      const expected: FeedHint = { key: 'example:products', format: 'rdf' }

      expect(hintFeeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the hint of a feed whose row names no format', () => {
      const value = 'https://example.com/alice/videos.xml'
      const expected: FeedHint = { key: 'example:videos' }

      expect(hintFeeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the hint of the key for a feed on an alias', () => {
      const aliasFeeds = defineFeedUrls('example', [
        {
          key: 'videos',
          main: 'https://feeds.example.com/{username}.xml',
          aliases: ['https://example.com/{username}/rss'],
        },
      ])
      const value = 'https://example.com/alice/rss'
      const expected: FeedHint = { key: 'example:videos' }

      expect(aliasFeeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the key of a feed URL', () => {
      const value = 'https://www.example.com/alice/feed.rss'
      const expected = 'example:posts'
      const hint = feeds.getFeedHint(value)

      expect(hint?.key).toBe(expected)
    })

    it('should pass a route word in another letter case on to a later row', () => {
      const value = 'http://example.com/alice/Feed.rss'
      const expected = 'example:board'
      const hint = feeds.getFeedHint(value)

      expect(hint?.key).toBe(expected)
    })

    it('should return the key of a feed on a fixed host with www with isWwwTenant', () => {
      const value = 'https://www.example.com/alice/videos.xml'
      const expected = 'example:videos'
      const hint = wwwTenantFeeds.getFeedHint(value)

      expect(hint?.key).toBe(expected)
    })

    it('should return the key of an apex row for a www host without isWwwTenant', () => {
      const value = 'https://www.example.org/rss'
      const expected = 'example:site'
      const hint = wwwStrippedFeeds.getFeedHint(value)

      expect(hint?.key).toBe(expected)
    })

    it('should read www in front of a tenant as that tenant when the table turns tenantWww on', () => {
      const value = 'https://www.alice.example.net/feed'
      const expected = 'example:blog'
      const hint = wwwPrefixFeeds.getFeedHint(value)

      expect(hint?.key).toBe(expected)
    })

    it('should read www in front of a host of a tenant domain as that host', () => {
      const value = 'https://www.meta.example.net/feeds/site'
      const expected = 'example:site'
      const hint = wwwPrefixFeeds.getFeedHint(value)

      expect(hint?.key).toBe(expected)
    })

    it('should return the key of a feed whose path opens on a value behind a doubled slash', () => {
      const value = 'https://www.example.com//alice/feed.rss'
      const expected = 'example:posts'
      const hint = feeds.getFeedHint(value)

      expect(hint?.key).toBe(expected)
    })

    it('should return the key of a feed on a tenant with a doubled slash after the host', () => {
      const value = 'https://meta.example.net//feeds/site'
      const expected = 'example:site'
      const hint = feeds.getFeedHint(value)

      expect(hint?.key).toBe(expected)
    })

    it('should return the key of a root feed with a doubled slash after the host', () => {
      const value = 'https://example.com//latest.rss'
      const expected = 'example:latest'
      const hint = rootFeeds.getFeedHint(value)

      expect(hint?.key).toBe(expected)
    })

    it('should return undefined for a page URL', () => {
      const value = 'https://www.example.com/alice'

      expect(feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.edu/alice/feed.rss'

      expect(feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('with a host pattern', () => {
      it('should return the key of a feed on www before a host the pattern matches', () => {
        const value = 'https://www.example.de/-alice/feed'
        const expected = 'example:profile'
        const hint = hostPatternFeeds.getFeedHint(value)

        expect(hint?.key).toBe(expected)
      })
    })
  })

  describe('forSite', () => {
    const siteFeeds = defineFeedUrls(
      'example',
      [
        { key: 'posts', main: '{scheme}://{blog}.{domain}/feed' },
        { key: 'products', main: '{scheme}://{host}/feed' },
      ],
      { hosts: { tenant: ['example.net', 'example.org'] } },
    )

    it('should fill the scheme of an http page', () => {
      const value = 'http://alice.example.net/about'
      const expected = 'http://alice.example.net/feed'
      const pageFeeds = siteFeeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: { blog: 'alice' } })).toBe(expected)
    })

    it('should return the feed with its hint', () => {
      const value = 'https://www.example.com/'
      const expected: FeedEntry = {
        uri: 'https://www.example.com/feed',
        hint: { key: 'example:products' },
      }
      const pageFeeds = siteFeeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('products')).toEqual(expected)
    })

    it('should return every spelling of the feed with its hint', () => {
      const spellingFeeds = defineFeedUrls('example', [
        {
          key: 'posts',
          main: '{scheme}://{host}{/base*}/feed/',
          aliases: ['{scheme}://{host}{/base*}/index.php/feed/'],
        },
      ])
      const value = 'https://example.com/archives/13/'
      const expected: FeedSpellings = {
        uri: ['https://example.com/feed/', 'https://example.com/index.php/feed/'],
        hint: { key: 'example:posts' },
      }
      const pageFeeds = spellingFeeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts')).toEqual(expected)
    })

    it('should return undefined for a format no row of the key has', () => {
      const value = 'https://example.com/forum/t/1'
      const pageFeeds = rootFeeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('latest', { format: 'atom' })).toBeUndefined()
    })

    it('should return undefined for an unparsable URL', () => {
      const value = 'not a url'

      expect(siteFeeds.forSite(value)).toBeUndefined()
    })
  })

  describe('with a multi-segment placeholder', () => {
    describe('getFeedHint', () => {
      it('should return the key of a feed with a run of slashes between segments', () => {
        const value = 'https://www.example.com/docs//api/feed'
        const expected = 'example:folder'
        const hint = pathFeeds.getFeedHint(value)

        expect(hint?.key).toBe(expected)
      })
    })
  })

  describe('with a feed on a host no row names', () => {
    it('should read the feed under the root the URL shows', () => {
      const value = 'https://example.org/forum/latest.rss'
      const options = { isAnyHost: true }
      const expected: Record<string, UrlValue> = {
        scheme: 'https',
        host: 'example.org',
        base: ['forum'],
      }
      const match = selfHostedRootFeeds.readUrl(value, options)

      expect(match?.values).toEqual(expected)
    })

    it('should read the feed under the base given', () => {
      const value = 'https://example.org/forum/search.rss?q=cats'
      const options = { base: '/forum' }
      const expected: Record<string, UrlValue> = {
        query: 'cats',
        scheme: 'https',
        host: 'example.org',
        base: ['forum'],
      }
      const match = selfHostedRootFeeds.readUrl(value, options)

      expect(match?.values).toEqual(expected)
    })

    it('should return no hint for a feed only a read under a base takes', () => {
      const value = 'https://example.org/forum/latest.rss'

      expect(selfHostedRootFeeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return no main URL for a feed only a read under a base takes', () => {
      const value = 'http://example.org/forum/latest.rss'

      expect(selfHostedRootFeeds.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return the hint of a feed read on any host', () => {
      const value = 'https://example.org/forum/latest.rss'
      const options = { isAnyHost: true }
      const expected: FeedHint = { key: 'example:latest' }

      expect(selfHostedRootFeeds.getFeedHint(value, options)).toEqual(expected)
    })

    it('should return the main URL of a feed read on any host', () => {
      const value = 'https://example.org/forum/latest.rss'
      const options = { isAnyHost: true }

      expect(selfHostedRootFeeds.getMainFeedUrl(value, options)).toBe(value)
    })
  })
})

describe('getMainFeedUrl', () => {
  const rows = [
    {
      key: 'sounds',
      main: 'https://feeds.example.com/users/{userId}/sounds.rss',
      aliases: ['https://feeds.example.com/users/{userId}'],
    },
  ]
  const checked = definePlatform({
    feeds: defineFeedUrls('example', rows, {
      checks: { userId: (value) => includesAnyOf(value, 'example:users:') },
    }),
    pages: defineTable([]),
  })
  const unchecked = definePlatform({
    feeds: defineFeedUrls('example', rows),
    pages: defineTable([]),
  })

  it('should write an alias a platform claims as its main URL', () => {
    const value = 'https://feeds.example.com/users/example:users:123'
    const expected = 'https://feeds.example.com/users/example:users:123/sounds.rss'

    expect(getMainFeedUrl(value, [checked])).toBe(expected)
  })

  it('should return undefined for a URL the check of the table refuses', () => {
    const value = 'https://feeds.example.com/users/123'

    expect(getMainFeedUrl(value, [checked])).toBeUndefined()
  })

  it('should return the main URL from the next platform that claims the URL', () => {
    const value = 'https://feeds.example.com/users/123'
    const expected = 'https://feeds.example.com/users/123/sounds.rss'

    expect(getMainFeedUrl(value, [checked, unchecked])).toBe(expected)
  })

  it('should return undefined for a URL no platform claims', () => {
    const value = 'https://example.org/feed'

    expect(getMainFeedUrl(value, [checked, unchecked])).toBeUndefined()
  })

  it('should drop www in front of a tenant', () => {
    const value = 'https://www.alice.example.net/feed'
    const expected = 'https://alice.example.net/feed'
    const platform = definePlatform({ feeds: wwwPrefixFeeds, pages: defineTable([]) })

    expect(getMainFeedUrl(value, [platform])).toBe(expected)
  })
})

describe('getMainFeedUrl with query parameters', () => {
  const table = defineFeedUrls('example', [{ key: 'posts', main: 'https://example.com/feed' }], {
    queryParams: queryParamsRegex,
  })

  it('should drop a parameter the table does not name', () => {
    const value = 'https://example.com/feed?tag=news&token=abc123&page=2'
    const expected = 'https://example.com/feed?tag=news&page=2'

    expect(table.getMainFeedUrl(value)).toBe(expected)
  })

  it('should drop the question mark with the last parameter', () => {
    const value = 'https://example.com/feed?token=abc123'
    const expected = 'https://example.com/feed'

    expect(table.getMainFeedUrl(value)).toBe(expected)
  })

  it('should keep the spelling of a URL with nothing to drop', () => {
    const value = 'https://example.com/feed?tag=a+b%20c&tag=d&page=2'

    expect(table.getMainFeedUrl(value)).toBe(value)
  })

  it('should keep every value of a repeated list', () => {
    const value = 'https://example.com/feed?tag[]=a&tag%5B%5D=b&token=abc123'
    const expected = 'https://example.com/feed?tag[]=a&tag%5B%5D=b'

    expect(table.getMainFeedUrl(value)).toBe(expected)
  })

  it('should drop a parameter after a semicolon', () => {
    const value = 'https://example.com/feed?tag=news;token=abc123'
    const expected = 'https://example.com/feed?tag=news'

    expect(table.getMainFeedUrl(value)).toBe(expected)
  })

  it('should keep a semicolon inside a value', () => {
    const value = 'https://example.com/feed?tag=a;b&token=abc123'
    const expected = 'https://example.com/feed?tag=a;b'

    expect(table.getMainFeedUrl(value)).toBe(expected)
  })

  it('should drop a parameter after an escaped ampersand', () => {
    const value = 'https://example.com/feed?tag=news%26token%3Dabc123'
    const expected = 'https://example.com/feed?tag=news'

    expect(table.getMainFeedUrl(value)).toBe(expected)
  })

  it('should drop a parameter after an ampersand entity', () => {
    const value = 'https://example.com/feed?tag=news&amp;token=abc123'
    const expected = 'https://example.com/feed?tag=news'

    expect(table.getMainFeedUrl(value)).toBe(expected)
  })

  it('should drop a first parameter with the ampersand entity after it', () => {
    const value = 'https://example.com/feed?token=abc123&amp;tag=news'
    const expected = 'https://example.com/feed?tag=news'

    expect(table.getMainFeedUrl(value)).toBe(expected)
  })

  it('should drop a parameter with an escaped name', () => {
    const value = 'https://example.com/feed?tag=news&feed%5Ftoken=abc123'
    const expected = 'https://example.com/feed?tag=news'

    expect(table.getMainFeedUrl(value)).toBe(expected)
  })

  it('should read a dropped parameter as before', () => {
    const value = 'https://example.com/feed?token=abc123'
    const expected: FeedHint = { key: 'example:posts' }

    expect(table.getFeedHint(value)).toEqual(expected)
  })

  it('should keep a parameter after a long run of escaped ampersands', () => {
    const value = `https://example.com/feed?token=${'%26'.repeat(200_000)};tag=news`
    const expected = 'https://example.com/feed?tag=news'

    expect(table.getMainFeedUrl(value)).toBe(expected)
  })
})

describe('withFeedBuildHooks', () => {
  const table = defineFeedUrls(
    'example',
    [
      { key: 'posts', main: '{scheme}://{host}/feed', aliases: ['{scheme}://{host}/rss'] },
      { key: 'tag', main: '{scheme}://{host}/tag/{tag}/feed' },
    ],
    { hosts: { tenant: ['example.net'] } },
  )
  const hooked = withFeedBuildHooks(table, {
    values: (values) => ({ ...values, tag: values.tag ?? 'default' }),
    url: (url, key) => `${url}#${key}`,
  })

  it('should build from the values the hook gives', () => {
    const value = {
      scheme: 'https',
      host: 'alice.example.net',
    }
    const expected = 'https://alice.example.net/tag/default/feed#tag'

    expect(hooked.getFeedUrl('tag', { values: value })).toBe(expected)
  })

  it('should respell the URL of an entry', () => {
    const value = {
      scheme: 'https',
      host: 'alice.example.net',
      tag: 'music',
    }
    const expected: FeedEntry = {
      uri: 'https://alice.example.net/tag/music/feed#tag',
      hint: { key: 'example:tag' },
    }

    expect(hooked.getFeedEntry('tag', { values: value })).toEqual(expected)
  })

  it('should respell each spelling of a feed', () => {
    const value = {
      scheme: 'https',
      host: 'alice.example.net',
    }
    const expected: FeedSpellings = {
      uri: ['https://alice.example.net/feed#posts', 'https://alice.example.net/rss#posts'],
      hint: { key: 'example:posts' },
    }

    expect(hooked.getFeedSpellings('posts', { values: value })).toEqual(expected)
  })

  it('should run the hooks on the table of a site', () => {
    const value = 'https://alice.example.net/about'
    const expected = 'https://alice.example.net/tag/default/feed#tag'
    const siteFeeds = hooked.forSite(value)

    expect(siteFeeds?.getFeedUrl('tag')).toBe(expected)
  })

  it('should keep the reads of the table', () => {
    const value = 'https://alice.example.net/rss'
    const expected: FeedHint = { key: 'example:posts' }

    expect(hooked.getFeedHint(value)).toEqual(expected)
  })

  it('should respell the main URL of a feed read on any host', () => {
    const selfHosted = withFeedBuildHooks(selfHostedRootFeeds, {
      url: (url, key) => `${url}#${key}`,
    })
    const value = 'https://example.org/forum/latest.rss'
    const options = { isAnyHost: true }
    const expected = 'https://example.org/forum/latest.rss#latest'

    expect(selfHosted.getMainFeedUrl(value, options)).toBe(expected)
  })

  it('should return undefined for a build the values do not fill', () => {
    const value = { scheme: 'https' }

    expect(hooked.getFeedUrl('tag', { values: value })).toBeUndefined()
  })

  it('should build nothing on the table of a site when the hook gives no values', () => {
    const refusing = withFeedBuildHooks(table, { values: () => undefined })
    const siteFeeds = refusing.forSite('https://alice.example.net/about')

    expect(siteFeeds?.getFeedUrl('posts')).toBeUndefined()
  })

  it('should return no entry on the table of a site when the hook gives no values', () => {
    const refusing = withFeedBuildHooks(table, { values: () => undefined })
    const siteFeeds = refusing.forSite('https://alice.example.net/about')

    expect(siteFeeds?.getFeedEntry('posts')).toBeUndefined()
  })

  it('should return no spellings on the table of a site when the hook gives no values', () => {
    const refusing = withFeedBuildHooks(table, { values: () => undefined })
    const siteFeeds = refusing.forSite('https://alice.example.net/about')

    expect(siteFeeds?.getFeedSpellings('posts')).toBeUndefined()
  })

  it('should build from the raw values the hook gives', () => {
    const tagsTable = defineFeedUrls(
      'example',
      [{ key: 'tags', main: '{scheme}://{host}/tags{/tags*}/feed' }],
      { hosts: { tenant: ['example.net'] } },
    )
    const reverseTags = (values: UrlValues): UrlValues => {
      return Array.isArray(values.tags) ? { ...values, tags: values.tags.toReversed() } : values
    }
    const reversed = withFeedBuildHooks(tagsTable, {
      values: reverseTags,
      rawValues: reverseTags,
    })
    const match = tagsTable.readUrl('https://alice.example.net/tags/c+plus/rust/feed')
    const options = {
      values: match?.values,
      rawValues: match?.rawValues,
    }
    const expected = 'https://alice.example.net/tags/rust/c+plus/feed'

    expect(reversed.getFeedUrl('tags', options)).toBe(expected)
  })
})
