import type { UrlHosts, UrlRowCheck } from 'urlmason'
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

// A later page of a listing serves the feed of the listing: /category/news/page/2/feed/ answers 301
// to /category/news/feed/. Its query form serves the later page itself, so it stays apart.
const withPagedAliases = (page: string, rows: Array<FeedUrlRow>): Array<FeedUrlRow> => {
  return rows.map((row) => {
    const urls = [row.main, ...(row.aliases ?? [])].filter((url) => !url.includes('?'))
    const pagedUrls = urls.map((url) => `${page}/page/{page}${url.slice(page.length)}`)

    return { ...row, aliases: [...(row.aliases ?? []), ...pagedUrls] }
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

const getListingRows = /* #__NO_SIDE_EFFECTS__ */ (
  key: string,
  page: string,
  formats: Array<FeedFormat>,
): Array<FeedUrlRow> => {
  return withPagedAliases(`${tenant}${page}`, getTenantRows(key, page, formats))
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
  page: digitsRegex,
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
  ...getListingRows('posts', '', postsFormats),
  // A slug can carry a parent category or a page number behind it.
  ...getListingRows('category', '/category{/category*}', postsFormats),
  ...getListingRows('tag', '/tag{/tag*}', postsFormats),
  ...getListingRows('author', '/author{/author*}', postsFormats),
  // The two open paths share a shape, so a path that is no date is read as a post's.
  ...getListingRows('date-archive', '{/date*}', postsFormats).map((row) => {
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
    // A post on the shape of a paged date archive, as /my-post/page/2/feed/, reads as a post.
    isFallThrough: true,
    lenient: { textCase: true, trailingSlash: true },
  })
}

export const wordpress = defineWordpressFeeds(hosts)
