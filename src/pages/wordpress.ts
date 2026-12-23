import { isSubdomainOf } from 'trousse'
import type { UrlRowCheck } from 'urlmason'
import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

export const hosts = {
  tenant: [
    'edublogs.org',
    'home.blog',
    'hypotheses.org',
    'unblog.fr',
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
const categoryPathRegex = /^[^/]+(?:\/(?!(?:feed|rdf|rss2?|atom|embed|page)(?:\/|$))[^/]+)*$/i
// A year, month or day archive, under /date/ where the permalinks start with the post id.
const datePathRegex = /^(?:date\/)?\d{4}(?:\/\d{2}){0,2}$/i

// The rewrite endpoints a nested category path ends at. `amp` is the AMP view of the category,
// which redirects to the category itself.
const categoryEndpoints = ['feed', 'rdf', 'rss', 'rss2', 'atom', 'embed', 'page', 'amp']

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
  postId: digitsRegex,
  pageId: digitsRegex,
  attachmentId: digitsRegex,
  categoryId: digitsRegex,
}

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
  // Without pretty permalinks, a post, a page or a category is its id in the query of the site, and
  // the site can sit in a folder, which reads as a post.
  { key: 'post', main: `${tenant}{/post*}?p={postId}` },
  { key: 'post', main: `${tenant}{/post*}?page_id={pageId}` },
  { key: 'post', main: `${tenant}{/post*}?attachment_id={attachmentId}` },
  { key: 'post', main: `${tenant}{/post*}?cat={categoryId}` },
  { key: 'post', main: `${tenant}{/post*}` },
  { key: 'site', main: `${tenant}{/tail*}?p={postId}` },
  { key: 'site', main: `${tenant}{/tail*}?page_id={pageId}` },
  { key: 'site', main: `${tenant}{/tail*}?attachment_id={attachmentId}` },
  { key: 'site', main: `${tenant}{/tail*}?cat={categoryId}` },
  { key: 'site', main: `${tenant}{/tail*}` },
])

// The checks and the marks of a page table that reads WordPress's page rows.
export const wordpressPageOptions = {
  checks: pageChecks,
  lenient: { textCase: true, trailingSlash: true },
}

// An unregistered {name}.home.blog redirects to home.blog, whose every page links its feed.
const pages = urlRows([
  { key: 'platform-feed', main: '{scheme}://home.blog/feed/', lenient: { trailingSlash: false } },
  ...wordpressSitePages,
])

export const wordpress = definePageUrls(pages, { hosts, ...wordpressPageOptions })
