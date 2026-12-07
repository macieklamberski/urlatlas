import { isSubdomainOf } from 'trousse'
import type { UrlHosts, UrlRowCheck } from 'urlmason'
import type { FeedFormat, FeedUrlRow, FeedUrlTable } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

type DefineWordpressFeeds = (hosts: UrlHosts) => FeedUrlTable

const hosts = {
  tenant: [
    'edublogs.org',
    'home.blog',
    'hypotheses.org',
    'unblog.fr',
    'wordpress.com',
    'wpcomstaging.com',
  ],
}

// A year, month or day archive, under /date/ where the permalinks start with the post id, and a
// later page of one.
const dateArchiveRegex = /^(?:date\/)?\d{4}(?:\/\d{2}){0,2}(?:\/page\/\d+)?$/i
// The segment after an archive route is its slug: /tag/feed/ is the tag named feed. A later
// `feed` is the feed endpoint, so the path names its feed twice.
const archiveSlugRegex = /^[^/]+(?:\/(?!feed(?:\/|$))[^/]+)*$/i
// suffixes: WordPress's own scripts, and the search results
const reservedPathRegex = /^(?:[^/]*\.(?:php|xml)|search)(?:\/|$)/i
const feedSegmentRegex = /(?:^|\/)feed(?:\/|$)/i
const pageNumberRegex = /^page\/\d+$/i
// A nested category holds every parent slug and ends at the first of WordPress's rewrite endpoints
// after it: /category/news/page/2/ is the category news.
const categoryPathRegex = /^[^/]+(?:\/(?!(?:feed|rdf|rss2?|atom|embed|page)(?:\/|$))[^/]+)*$/i
// A year, month or day archive, under /date/ where the permalinks start with the post id.
const datePathRegex = /^(?:date\/)?\d{4}(?:\/\d{2}){0,2}$/i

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

// The rewrite endpoints a nested category path ends at. `amp` is the AMP view of the category,
// which redirects to the category itself.
const categoryEndpoints = ['feed', 'rdf', 'rss', 'rss2', 'atom', 'embed', 'page', 'amp']

const tenant = '{scheme}://{host}'

// The path of a post or a page: no script, no search, no feed endpoint, no page number alone.
const isPostPath = (path: string): boolean => {
  return (
    !reservedPathRegex.test(path) && !feedSegmentRegex.test(path) && !pageNumberRegex.test(path)
  )
}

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

const isHypothesesHost = (host: string | undefined): boolean => {
  return isSubdomainOf(`https://${host}`, 'hypotheses.org')
}

// On hypotheses.org a post lives at /{post_id}, so a path of digits there is a post and never a
// year archive.
const isDateArchive: UrlRowCheck = (date, { host }) => {
  return !(digitsRegex.test(date) && isHypothesesHost(host))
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
}
const dateArchiveChecks = { date: isDateArchive }
const feedRssChecks = { host: isFeedRssHost }

const pageChecks = {
  category: categoryPathRegex,
  date: datePathRegex,
  post: isPostPath,
  page: digitsRegex,
}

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

// The pages of any WordPress site. A later page of a listing, `/page/2/`, and a post's AMP, embed,
// trackback and comment pages are the listing or the post itself. WordPress's own folders and
// scripts, its search results and a feed endpoint are no post, so they read as the site.
export const wordpressSitePages = urlRows([
  { key: 'site', main: `${tenant}/wp-admin{/tail*}` },
  { key: 'site', main: `${tenant}/wp-content{/tail*}` },
  { key: 'site', main: `${tenant}/wp-includes{/tail*}` },
  { key: 'site', main: `${tenant}/wp-json{/tail*}` },
  ...categoryEndpoints.flatMap((endpoint) => [
    { key: 'category', main: `${tenant}/category{/category*}/${endpoint}{/rest*}` },
    { key: 'category', main: `${tenant}/category{/category*}/${endpoint}` },
  ]),
  { key: 'category', main: `${tenant}/category{/category*}` },
  { key: 'tag', main: `${tenant}/tag/{tag}{/tail*}` },
  { key: 'author', main: `${tenant}/author/{author}{/tail*}` },
  { key: 'date-archive', main: `${tenant}{/date*}/page/{page}`, checks: dateArchiveChecks },
  { key: 'date-archive', main: `${tenant}{/date*}`, checks: dateArchiveChecks },
  { key: 'post', main: `${tenant}{/post*}/page/{page}` },
  { key: 'post', main: `${tenant}{/post*}/amp` },
  { key: 'post', main: `${tenant}{/post*}/embed` },
  { key: 'post', main: `${tenant}{/post*}/trackback` },
  { key: 'post', main: `${tenant}{/post*}/comment-page-{page}` },
  { key: 'post', main: `${tenant}{/post*}` },
  { key: 'site', main: `${tenant}{/tail*}` },
])

// The checks and the marks of a page table that reads WordPress's page rows.
export const wordpressPageOptions = {
  checks: pageChecks,
  lenient: { textCase: true, trailingSlash: true },
}

// An unregistered {name}.home.blog redirects to home.blog, whose every page links its feed.
const pages = urlRows([
  { key: 'platform-feed', main: 'https://home.blog/feed/', lenient: { trailingSlash: false } },
  ...wordpressSitePages,
])

// The WordPress feeds of one hosting service, claimed on its tenant domains.
export const defineWordpressFeeds: DefineWordpressFeeds = (tenantHosts) => {
  return defineFeedUrls('wordpress', feeds, {
    hosts: tenantHosts,
    checks: feedChecks,
    lenient: { textCase: true, trailingSlash: true },
  })
}

export const wordpress = definePlatform({
  hosts,
  feeds: defineWordpressFeeds(hosts),
  pages: definePageUrls(pages, { hosts, ...wordpressPageOptions }),
})
