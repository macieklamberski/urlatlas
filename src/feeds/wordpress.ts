import type { UrlHosts, UrlRow, UrlRowCheck } from 'urlmason'
import {
  dateArchiveChecks,
  hosts,
  isHypothesesHost,
  isPostPath,
  tenant,
} from '../pages/wordpress.js'
import type { FeedFormat, FeedUrlRow, FeedUrlTable } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

type DefineWordpressFeeds = (hosts: UrlHosts) => FeedUrlTable

// A year, month or day archive, under /date/ where the permalinks start with the post id, and a
// later page of one.
const dateArchiveRegex = /^(?:date\/)?\d{4}(?:\/\d{2}){0,2}(?:\/page\/\d+)?$/i
// The segment after an archive route is its slug: /tag/feed/ is the tag named feed. A later
// `feed` is the feed endpoint, so the path names its feed twice.
const archiveSlugRegex = /^[^/]+(?:\/(?!feed(?:\/|$))[^/]+)*$/i

// WordPress serves every feed of a page both under its /feed/ path and as a ?feed= query, so each
// spelling after the first is an alias of it.
const feedSpellings: Array<[FeedFormat, Array<string>]> = [
  ['rss', ['/feed/', '/?feed=rss', '/feed/rss2/', '/?feed=rss2']],
  ['atom', ['/feed/atom/', '/?feed=atom']],
  ['rdf', ['/feed/rdf/', '/?feed=rdf']],
]

// Fetched on terrytao.wordpress.com and gowers.wordpress.com on 2026-11-20, for the site and the
// comments feeds: each alias answers 301 to its main URL, /feed/rss/ included. A post's and an
// archive's are the same routes under their page and were not fetched. On 2026-11-30 /feed/rss/
// answered 301 to /feed/ on every tenant domain but hypotheses.org, which serves an HTML page.
const feedRssSpellings: Array<[FeedFormat, Array<string>]> = [
  ['rss', ['/feed/', '/?feed=rss', '/feed/rss2/', '/?feed=rss2', '/feed/rss/']],
]

const siteSpellings = [...feedRssSpellings, ...feedSpellings.filter(([format]) => format !== 'rss')]

const postsFormats: Array<FeedFormat> = ['rss', 'atom', 'rdf']
// WordPress has no RDF comment template, so the RDF form of a comment feed lists posts.
const commentsFormats: Array<FeedFormat> = ['rss', 'atom']

const archiveKeys = ['category', 'tag', 'author', 'date-archive']

const getFeedRows = /* #__NO_SIDE_EFFECTS__ */ (
  key: string,
  page: string,
  formats: Array<FeedFormat>,
  spellings = feedSpellings,
): Array<FeedUrlRow> => {
  return spellings
    .filter(([format]) => formats.includes(format))
    .map(([format, [main, ...aliases]]) => {
      return {
        key,
        main: `${page}${main}`,
        format,
        aliases: aliases.map((alias) => `${page}${alias}`),
      }
    })
}

// The feed of a later page of an archive. WordPress answers /page/2/feed/ with a redirect to the
// archive's own feed, or with 404, so it reads as that feed. /page/2/?feed=rss2 serves the posts of
// the second page at /feed/?paged=2, another feed under the same key.
const getPagedRows = /* #__NO_SIDE_EFFECTS__ */ (
  key: string,
  page: string,
  checks: UrlRow['checks'] = {},
): Array<FeedUrlRow> => {
  const archive = `${tenant}${page}`
  const paged = `${archive}/page/{paged}`
  const feedRssRow: FeedUrlRow = {
    key,
    main: `${archive}/feed/`,
    format: 'rss',
    aliases: [`${paged}/feed/`, `${paged}/feed/rss2/`, `${paged}/feed/rss/`],
    checks: { ...checks, ...feedRssChecks },
  }
  const rows = feedSpellings.flatMap(([format, spellings]) => {
    const [main] = spellings
    const paths = spellings.filter((spelling) => !spelling.includes('?'))
    const queries = spellings.filter((spelling) => spelling.includes('?'))

    return [
      {
        key,
        main: `${archive}${main}`,
        format,
        aliases: paths.map((path) => `${paged}${path}`),
        checks,
      },
      {
        key,
        main: `${archive}${main}?paged={paged}`,
        format,
        aliases: queries.map((query) => `${paged}${query}`),
        checks,
      },
    ]
  })

  return [feedRssRow, ...rows]
}

// The /feed/rss/ row comes first, so a host its check refuses builds and reads the plain row.
const getTenantRows = /* #__NO_SIDE_EFFECTS__ */ (
  key: string,
  page: string,
  formats: Array<FeedFormat>,
): Array<FeedUrlRow> => {
  return [
    ...getFeedRows(key, `${tenant}${page}`, formats, feedRssSpellings).map((row) => {
      return { ...row, checks: feedRssChecks }
    }),
    ...getFeedRows(key, `${tenant}${page}`, formats),
  ]
}

// A site on its own domain, where nothing in the URL names WordPress. On 46zoo.xii.jp on
// 2026-12-07, /feed/rss/ served the posts of /feed/ in the RSS 0.92 template, the same body as
// ?feed=rss. Its comment feeds take no /feed/rss/: /comments/feed/rss/ served the posts there.
const getSiteRows = /* #__NO_SIDE_EFFECTS__ */ (
  key: string,
  page: string,
  formats: Array<FeedFormat>,
  spellings = siteSpellings,
): Array<FeedUrlRow> => {
  return getFeedRows(key, `{scheme}://{host}{/base*}${page}`, formats, spellings).map((row) => ({
    ...row,
    variant: 'site',
    isBuildOnly: true,
  }))
}

// hypotheses.org answers /feed/rss/ with an HTML page, not a redirect to its feed.
const isFeedRssHost: UrlRowCheck = (host) => {
  return !isHypothesesHost(host)
}

const feedChecks = {
  category: archiveSlugRegex,
  tag: archiveSlugRegex,
  author: archiveSlugRegex,
  date: dateArchiveRegex,
  post: isPostPath,
  paged: digitsRegex,
}

const feedRssChecks = { host: isFeedRssHost }

// The site-wide comments feed takes its query form from the site root, not /comments. Without
// pretty permalinks, ?feed=comments-rss serves the RSS 0.92 posts template.
const feeds = feedRows([
  {
    key: 'comments',
    main: `${tenant}/comments/feed/`,
    format: 'rss',
    aliases: [
      `${tenant}/comments/feed/rss2/`,
      `${tenant}/?feed=comments-rss2`,
      `${tenant}/comments/feed/rss/`,
    ],
    checks: feedRssChecks,
  },
  {
    key: 'comments',
    main: `${tenant}/comments/feed/`,
    format: 'rss',
    aliases: [`${tenant}/comments/feed/rss2/`, `${tenant}/?feed=comments-rss2`],
  },
  {
    key: 'comments',
    main: `${tenant}/comments/feed/atom/`,
    format: 'atom',
    aliases: [`${tenant}/?feed=comments-atom`],
  },
  ...getTenantRows('posts', '', postsFormats),
  ...getPagedRows('category', '/category{/category*}'),
  ...getPagedRows('tag', '/tag{/tag*}'),
  ...getPagedRows('author', '/author{/author*}'),
  ...getPagedRows('date-archive', '{/date*}', dateArchiveChecks),
  // A slug can carry a parent category or a page number behind it.
  ...getTenantRows('category', '/category{/category*}', postsFormats),
  ...getTenantRows('tag', '/tag{/tag*}', postsFormats),
  ...getTenantRows('author', '/author{/author*}', postsFormats),
  // The two open paths share a shape, so a path that is no date is read as a post's.
  ...getTenantRows('date-archive', '{/date*}', postsFormats).map((row) => {
    return { ...row, checks: { ...row.checks, ...dateArchiveChecks } }
  }),
  ...getTenantRows('post-comments', '{/post*}', commentsFormats),
  ...archiveKeys.flatMap((key) => getSiteRows(key, '{/path*}', postsFormats)),
  ...getSiteRows('post-comments', '{/path*}', commentsFormats, feedSpellings),
  ...getSiteRows('posts', '', postsFormats),
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/comments/feed/',
    variant: 'site',
    format: 'rss',
    aliases: [
      '{scheme}://{host}{/base*}/comments/feed/rss2/',
      '{scheme}://{host}{/base*}/?feed=comments-rss2',
    ],
    isBuildOnly: true,
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/comments/feed/atom/',
    variant: 'site',
    format: 'atom',
    aliases: ['{scheme}://{host}{/base*}/?feed=comments-atom'],
    isBuildOnly: true,
  },
])

// The WordPress feeds of one hosting service, claimed on its tenant domains.
export const defineWordpressFeeds: DefineWordpressFeeds = (tenantHosts) => {
  return defineFeedUrls('wordpress', feeds, {
    hosts: tenantHosts,
    checks: feedChecks,
    lenient: { textCase: true, trailingSlash: true },
    // A path the archive rows refuse can be a post's.
    isFallThrough: true,
  })
}

export const wordpress = defineWordpressFeeds(hosts)
