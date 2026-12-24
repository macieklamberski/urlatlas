import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['weebly.com'] }

// A file extension is letters.
const extensionRegex = /^[a-z]+$/i

export const checks = { extension: extensionRegex }

// A blog sits under its page slug, as /articles/feed, and the default one under /blog. A page
// address ends in an extension, as /articles.html, which redirects to the bare slug. A site's own
// page is one segment with an optional `.html`. Any other extension reads as a blog, a file such
// as /favicon.ico included.
const pages = urlRows([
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

export const weebly = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { textCase: true, trailingSlash: true },
})
