import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['bloggo.nu'] }

// The about page belongs to the blog, not to a post.
const blogPaths = ['about']

const checks = { slug: (value: string) => !isAnyOf(value, blogPaths) }

const feeds = [
  { key: 'posts', main: '{scheme}://{host}/feed/' },
  { key: 'post-comments', main: '{scheme}://{host}/{slug}/feed/' },
] as const

// A post sits one segment deep.
const pages = [
  { key: 'post', main: '{scheme}://{host}/{slug}' },
  { key: 'blog', main: '{scheme}://{host}/{*}' },
] as const

export const bloggo = {
  hosts,
  feeds: defineFeedUrls('bloggo', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks, isFallThrough: true }),
} satisfies Platform
