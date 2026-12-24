import { filterQuery, getQueryPairs, isAnyOf, parseUrl } from 'trousse'
import type { UrlHosts, UrlRowCheck } from 'urlmason'
import type { FeedFormat, FeedUrlRow, FeedUrlTable } from '../../types.js'
import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'
import {
  dateArchiveChecks,
  hosts,
  isHypothesesHost,
  isPostPath,
  tenant,
} from '../pages/wordpress.js'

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

// The feeds of the later pages of one archive. A spelling with `paged` that only an unpaged row
// reads gets no main URL on an any-host read, since that main URL reads as the paged row.
const getPagedRows = /* #__NO_SIDE_EFFECTS__ */ (
  key: string,
  archive: string,
  spellings: Array<[FeedFormat, Array<string>]>,
): Array<FeedUrlRow> => {
  return spellings.map(([format, [main, ...aliases]]) => {
    const queries = aliases.filter((alias) => alias.includes('?'))
    const paths = aliases.filter((alias) => !alias.includes('?'))

    return {
      key,
      main: `${archive}${main}?paged={paged}`,
      format,
      aliases: [
        ...queries.map((query) => `${archive}/page/{paged}${query}`),
        ...queries.map((query) => `${archive}${query}&paged={paged}`),
        ...paths.map((path) => `${archive}${path}?paged={paged}`),
      ],
    }
  })
}

// The feeds of the home or an archive and of its later pages. WordPress answers /page/2/feed/ with
// a redirect to the listing's own feed, or with 404, so it is an alias of that feed.
// /page/2/?feed=rss2 serves the posts of the second page at /feed/?paged=2, under the same key.
const getArchiveRows = /* #__NO_SIDE_EFFECTS__ */ (
  key: string,
  page: string,
): Array<FeedUrlRow> => {
  const archive = `${tenant}${page}`
  const pagedRows = [
    ...getPagedRows(key, archive, feedRssSpellings).map((row) => {
      return { ...row, checks: feedRssChecks }
    }),
    ...getPagedRows(key, archive, feedSpellings),
  ]
  const rows = getTenantRows(key, page, postsFormats).map((row) => {
    const spellings = [row.main, ...(row.aliases ?? [])]
    const paths = spellings.filter((spelling) => !spelling.includes('?'))
    // A page read gives no `feedPage`, so the spellings of a page's feed leave these paths out.
    const pagePaths = paths.map((path) => path.replace(archive, `${archive}/page/{feedPage}`))

    return { ...row, aliases: [...(row.aliases ?? []), ...pagePaths] }
  })

  return [...pagedRows, ...rows]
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
  feedPage: digitsRegex,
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
  ...getArchiveRows('posts', ''),
  // A slug can carry a parent category behind it.
  ...getArchiveRows('category', '/category{/category*}'),
  ...getArchiveRows('tag', '/tag{/tag*}'),
  ...getArchiveRows('author', '/author{/author*}'),
  // The two open paths share a shape, so a path that is no date is read as a post's.
  ...getArchiveRows('date-archive', '{/date*}').map((row) => {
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

// The key that opens a member's feed: `wpmfeedkey` of the WishList Member plugin and `feedkey` of
// Simple:Press. Other parameters stay, since a site can filter its feed by any name, as
// `/companies/feed/?key=B` does by a first letter.
const privateKeys = ['wpmfeedkey', 'feedkey']
// A link of raw markup leaves `amp;` in front of a name.
const ampersandEntityRegex = /^(?:amp;)+/i

const isPrivateKey = (name: string): boolean => {
  return isAnyOf(name.replace(ampersandEntityRegex, ''), privateKeys)
}

const dropPrivateKeys = (url: string): string => {
  const parsedUrl = parseUrl(url)

  if (!parsedUrl || !getQueryPairs(parsedUrl).some(([name]) => isPrivateKey(name))) {
    return url
  }

  parsedUrl.search = filterQuery(parsedUrl, (name) => !isPrivateKey(name))

  return parsedUrl.href
}

// The WordPress feeds of one hosting service, claimed on its tenant domains.
export const defineWordpressFeeds: DefineWordpressFeeds = (tenantHosts) => {
  const table = defineFeedUrls('wordpress', feeds, {
    hosts: tenantHosts,
    checks: feedChecks,
    lenient: { textCase: true, trailingSlash: true },
    // A path the archive rows refuse can be a post's.
    isFallThrough: true,
  })

  return {
    ...table,
    getMainFeedUrl: (url, mainOptions) => {
      const mainUrl = table.getMainFeedUrl(url, mainOptions)

      return mainUrl && dropPrivateKeys(mainUrl)
    },
  }
}

export const wordpress = defineWordpressFeeds(hosts)
