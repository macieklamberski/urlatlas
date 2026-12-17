import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { tenant: ['bloggo.nu'] }

// A post sits one segment deep.
const pages = urlRows([
  // The about page belongs to the blog, not to a post.
  { key: 'blog', main: '{scheme}://{host}/about' },
  { key: 'post', main: '{scheme}://{host}/{slug}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const bloggo = definePageUrls(pages, {
  hosts,
  lenient: { trailingSlash: true, textCase: true },
})
