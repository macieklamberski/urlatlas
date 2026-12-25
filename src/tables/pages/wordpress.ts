import { isSubdomainOf } from 'trousse'
import type { UrlRowCheck } from 'urlmason'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, wordOrHyphenRegex } from '../../utils/urls.js'

export const hosts = {
  tenant: [
    'edublogs.org',
    'food.blog',
    'home.blog',
    'hypotheses.org',
    'news.blog',
    'school.blog',
    'tech.blog',
    'unblog.fr',
    'video.blog',
    'wordpress.com',
    'wpcomstaging.com',
  ],
}

// suffixes: WordPress's own scripts, and the search results
const reservedPathRegex = /^(?:[^/]*\.(?:php|xml)|search)(?:\/|$)/i
const feedSegmentRegex = /(?:^|\/)feed(?:\/|$)/i
const pageNumberRegex = /^page\/\d+$/i
// A nested category holds every parent slug and ends at the first of WordPress's rewrite endpoints
// after it: /category/news/page/2/ is the category news.
const categoryPathRegex = /^[^/]+(?:\/(?!(?:feed|rdf|rss2?|atom|embed|page|amp)(?:\/|$))[^/]+)*$/i
// A year, month or day archive, under /date/ where the permalinks start with the post id.
const datePathRegex = /^(?:date\/)?\d{4}(?:\/\d{2}){0,2}$/i
// An id, with the path a link can add behind it, as `?attachment_id=12/feed/`, which WordPress
// skips and a forum plugin reads.
const idPathRegex = /^\d+(?:(?:\/|feed\/?$).*)?$/i
// A year, a month or a day, as `2016`, `201610` or `20161025`.
const monthRegex = /^\d{4}(?:\d{2}){0,2}$/

// The rewrite endpoints a nested category path ends at. `amp` is the AMP view of the category,
// which redirects to the category itself.
const categoryEndpoints = ['feed', 'rdf', 'rss', 'rss2', 'atom', 'embed', 'page', 'amp'] as const

// The query of a page without pretty permalinks, on the site or on the folder it sits in, which
// reads as a post. A type limits an archive or a search to it.
const plainPages = [
  'p={postId}',
  'page_id={pageId}',
  'attachment_id={attachmentId}',
  'cat={categoryId}{&post_type}',
  'category_name={categoryName}{&post_type}',
  'tag={tagName}{&post_type}',
  'author={authorId}{&post_type}',
  'm={month}{&post_type}',
  's={search}{&post_type}',
  'post_type={postType}',
] as const

export const tenant = '{scheme}://{host}'

// The path of a post or a page: no script, no search, no feed endpoint, no page number alone.
export const isPostPath = (path: string): boolean => {
  return (
    !reservedPathRegex.test(path) && !feedSegmentRegex.test(path) && !pageNumberRegex.test(path)
  )
}

export const isHypothesesHost = (host: string | undefined): boolean => {
  return isSubdomainOf(`https://${host}`, 'hypotheses.org')
}

// On hypotheses.org a post lives at /{post_id}, so a path of digits there is a post and never a
// year archive.
const isDateArchive: UrlRowCheck = (date, { host }) => {
  return !(digitsRegex.test(date) && isHypothesesHost(host))
}

export const dateArchiveChecks = { date: isDateArchive }

const pageChecks = {
  category: categoryPathRegex,
  date: datePathRegex,
  post: isPostPath,
  page: digitsRegex,
  postId: idPathRegex,
  pageId: idPathRegex,
  attachmentId: idPathRegex,
  categoryId: digitsRegex,
  authorId: digitsRegex,
  month: monthRegex,
  postType: wordOrHyphenRegex,
}

// The pages of any WordPress site. A later page of a listing, `/page/2/`, and a post's AMP, embed,
// trackback and comment pages are the listing or the post itself. WordPress's own folders and
// scripts, its search results and a feed endpoint are no post, so they read as the site.
export const wordpressSitePages = urlRows([
  { key: 'site', main: `${tenant}/wp-admin{/tail*}` },
  { key: 'site', main: `${tenant}/wp-content{/tail*}` },
  { key: 'site', main: `${tenant}/wp-includes{/tail*}` },
  { key: 'site', main: `${tenant}/wp-json{/tail*}` },
  {
    key: 'category',
    main: `${tenant}/category{/category*}`,
    aliases: categoryEndpoints.flatMap((endpoint) => [
      `${tenant}/category{/category*}/${endpoint}{/rest*}` as const,
      `${tenant}/category{/category*}/${endpoint}` as const,
    ]),
  },
  { key: 'tag', main: `${tenant}/tag/{tag}{/tail*}` },
  { key: 'author', main: `${tenant}/author/{author}{/tail*}` },
  { key: 'date-archive', main: `${tenant}{/date*}/page/{page}`, checks: dateArchiveChecks },
  { key: 'date-archive', main: `${tenant}{/date*}`, checks: dateArchiveChecks },
  { key: 'post', main: `${tenant}{/post*}/page/{page}` },
  { key: 'post', main: `${tenant}{/post*}/amp` },
  { key: 'post', main: `${tenant}{/post*}/embed` },
  { key: 'post', main: `${tenant}{/post*}/trackback` },
  { key: 'post', main: `${tenant}{/post*}/comment-page-{page}` },
  ...plainPages.map((query) => ({ key: 'post' as const, main: `${tenant}{/post*}?${query}` })),
  { key: 'post', main: `${tenant}{/post*}` },
  ...plainPages.map((query) => ({ key: 'site' as const, main: `${tenant}{/tail*}?${query}` })),
  { key: 'site', main: `${tenant}{/tail*}` },
])

// The checks and the marks of a page table that reads WordPress's page rows.
export const wordpressPageOptions = {
  checks: pageChecks,
  lenient: { textCase: true, trailingSlash: true },
}

// An unregistered {name}.home.blog redirects to home.blog, whose every page links its feed. The
// other `.blog` domains do the same.
const pages = urlRows([
  { key: 'platform-feed', main: '{scheme}://home.blog/feed/', lenient: { trailingSlash: false } },
  { key: 'platform-feed', main: '{scheme}://food.blog/feed/', lenient: { trailingSlash: false } },
  { key: 'platform-feed', main: '{scheme}://news.blog/feed/', lenient: { trailingSlash: false } },
  { key: 'platform-feed', main: '{scheme}://school.blog/feed/', lenient: { trailingSlash: false } },
  { key: 'platform-feed', main: '{scheme}://tech.blog/feed/', lenient: { trailingSlash: false } },
  { key: 'platform-feed', main: '{scheme}://video.blog/feed/', lenient: { trailingSlash: false } },
  ...wordpressSitePages,
])

export const wordpress = definePageUrls(pages, { hosts, ...wordpressPageOptions })
