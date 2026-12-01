import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { tenant: ['weebly.com'] }

// A file extension is letters.
const extensionRegex = /^[a-z]+$/i

const checks = { extension: extensionRegex }

// A site's default blog sits under /blog.
const feeds = feedRows([
  { key: 'blog', main: '{scheme}://{host}/{page}/feed' },
  { key: 'blog', main: '{scheme}://{host}/blog/feed', isBuildOnly: true },
])

// A blog sits under its page slug, as /articles/feed, and the default one under /blog. A page
// address ends in an extension, as /articles.html, which redirects to the bare slug. A site's own
// page is one segment with an optional `.html`, and any other dot marks a file, as /favicon.ico.
const pages = pageRows([
  { key: 'home', main: '{scheme}://{host}' },
  {
    key: 'blog',
    main: '{scheme}://{host}/blog{/tail*}',
    aliases: ['{scheme}://{host}/blog.{extension}{/tail*}'],
  },
  {
    key: 'page',
    main: '{scheme}://{host}/{page}',
    aliases: ['{scheme}://{host}/{page}.html'],
    checks: { page: dotlessRegex },
  },
  { key: 'blog', main: '{scheme}://{host}/{page}.{extension}{/tail*}' },
  { key: 'blog', main: '{scheme}://{host}/{page}{/tail*}' },
])

export const weeblyFeeds = defineFeedUrls('weebly', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})

export const weeblyPages = definePageUrls(pages, { hosts, checks, lenient: { fixedCase: true } })

export const weebly = definePlatform({
  hosts,
  feeds: weeblyFeeds,
  pages: weeblyPages,
})
