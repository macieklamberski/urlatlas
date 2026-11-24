import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['bloggo.nu'] }

// The about page belongs to the blog, not to a post.
const blogPaths = ['about']

const feedChecks = { slug: (value: string) => !isAnyOf(value, blogPaths) }
const pageChecks = feedChecks

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/feed/' },
  { key: 'post-comments', main: '{scheme}://{host}/{slug}/feed/' },
])

// A post sits one segment deep.
const pages = pageRows([
  { key: 'post', main: '{scheme}://{host}/{slug}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const bloggo = {
  hosts,
  feeds: defineFeedUrls('bloggo', feeds, { hosts, checks: feedChecks }),
  pages: definePageUrls(pages, { hosts, checks: pageChecks }),
} satisfies Platform
