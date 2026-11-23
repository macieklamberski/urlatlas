import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['weebly.com'] }

// A file extension is letters.
const extensionRegex = /^[a-z]+$/i

const checks = { extension: extensionRegex }

const feeds = feedRows([{ key: 'blog', main: '{scheme}://{host}/{page}/feed' }])

// A blog sits under its page slug, as /articles/feed, and the default one under /blog. A page
// address ends in an extension, as /articles.html, which redirects to the bare slug.
const pages = pageRows([
  { key: 'home', main: '{scheme}://{host}' },
  {
    key: 'blog',
    main: '{scheme}://{host}/blog/{*}',
    aliases: ['{scheme}://{host}/blog.{extension}/{*}'],
  },
  { key: 'blog', main: '{scheme}://{host}/{page}.{extension}/{*}' },
  { key: 'blog', main: '{scheme}://{host}/{page}/{*}' },
])

export const weebly = {
  hosts,
  feeds: defineFeedUrls('weebly', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks, isFallThrough: true }),
} satisfies Platform
