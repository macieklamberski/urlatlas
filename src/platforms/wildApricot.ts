import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['wildapricot.org'] }

// Wild Apricot serves its own domain over https and redirects http there. A site on a custom
// domain is known only by its load balancer header, so its feeds are built on its host and claimed
// only on Wild Apricot's own domain. A module's feed also answers under the module's id, which
// names the blog or the events. A page's own `/RSS` can be either, so it is claimed under a key
// that names neither.
const feeds = feedRows([
  {
    key: 'blog',
    main: 'https://{site}.wildapricot.org/page-{page}/BlogPost/{id}/RSS',
    aliases: ['{scheme}://{site}.wildapricot.org/page-{page}/BlogPost/{id}/RSS'],
  },
  {
    key: 'events',
    main: 'https://{site}.wildapricot.org/page-{page}/EventModule/{id}/RSS',
    aliases: ['{scheme}://{site}.wildapricot.org/page-{page}/EventModule/{id}/RSS'],
  },
  {
    key: 'page',
    main: 'https://{site}.wildapricot.org/page-{page}/RSS',
    aliases: ['{scheme}://{site}.wildapricot.org/page-{page}/RSS'],
  },
  // A page's other spellings name no page id, so each is a row of its own.
  {
    key: 'page',
    main: 'https://{site}.wildapricot.org/{name}/RSS',
    aliases: ['{scheme}://{site}.wildapricot.org/{name}/RSS'],
  },
  {
    key: 'page',
    main: 'https://{site}.wildapricot.org/widget/{name}/RSS',
    aliases: ['{scheme}://{site}.wildapricot.org/widget/{name}/RSS'],
  },
  {
    key: 'page',
    main: 'https://{site}.wildapricot.org/RSS',
    aliases: ['{scheme}://{site}.wildapricot.org/RSS'],
  },
  {
    key: 'page',
    main: 'https://{site}.wildapricot.org/widget/RSS',
    aliases: ['{scheme}://{site}.wildapricot.org/widget/RSS'],
  },
  { key: 'blog', main: '{scheme}://{host}/page-{page}/BlogPost/{id}/RSS' },
  { key: 'events', main: '{scheme}://{host}/page-{page}/EventModule/{id}/RSS' },
  // A module's feed is its path with `/RSS` after it, which the page row below claims when the
  // path is one segment.
  { key: 'blog', main: '{scheme}://{host}{/path*}/RSS', isBuildOnly: true },
  { key: 'events', main: '{scheme}://{host}{/path*}/RSS', isBuildOnly: true },
  // A blog on the home page serves its feed at the site's `/RSS`.
  { key: 'site', main: '{scheme}://{host}/RSS', isBuildOnly: true },
  { key: 'page', main: '{scheme}://{host}/page-{page}/RSS' },
  // A page's feed answers under its friendly path too, at the site's root and in its widget view,
  // as `/news/RSS` and `/widget/Events/RSS`. Each names its module feed as its self link. The
  // friendly path is one segment, named apart from a module's `{/path*}`, so a module's path never
  // fills it. None of these names the page id, so each is a row of its own.
  { key: 'page', main: '{scheme}://{host}/{name}/RSS' },
  { key: 'page', main: '{scheme}://{host}/widget/{name}/RSS' },
  { key: 'page', main: '{scheme}://{host}/RSS' },
  { key: 'page', main: '{scheme}://{host}/widget/RSS' },
])

// A module page sits under its path, and a blog on the home page at the root.
const pages = pageRows([
  { key: 'module', main: '{scheme}://{host}{/path*}' },
  { key: 'home', main: '{scheme}://{host}' },
])

export const wildApricotFeeds = defineFeedUrls('wild-apricot', feeds, {
  hosts,
  lenient: { trailingSlash: true, fixedCase: true },
})

export const wildApricotPages = definePageUrls(pages, { hosts })

export const wildApricot = definePlatform({
  hosts,
  feeds: wildApricotFeeds,
  pages: wildApricotPages,
})
