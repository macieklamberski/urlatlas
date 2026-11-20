import type { Platform, UrlTableOptions } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

// A blog is one label under fc2.net.
const hosts = { tenants: ['fc2.net'] }

// A blog on fc2.com is one label under blog.fc2.com or a numbered blog{n}.fc2.com.
const blogDomainRegex = /^blog\d*\.fc2\.com$/i

// A category is named by its number, as in /blog-category-12.html.
const checks = { category: digitsRegex }

const options: UrlTableOptions = { hosts: { tenants: [...hosts.tenants, blogDomainRegex] }, checks }

const feeds = [
  { key: 'posts', main: '{scheme}://{host}/?xml' },
  { key: 'comments', main: '{scheme}://{host}/?xml&comment' },
  { key: 'trackbacks', main: '{scheme}://{host}/?xml&trackback' },
  // The posts narrowed to one category or one tag. Their pages link only the posts feed.
  { key: 'category', main: '{scheme}://{host}/?xml&category={category}' },
  { key: 'tag', main: '{scheme}://{host}/?xml&utag={tag}' },
] as const

const pages = [] as const

export const fc2 = {
  hosts,
  feeds: defineFeedUrls('fc2', feeds, options),
  pages: defineUrls(pages, options),
} satisfies Platform
