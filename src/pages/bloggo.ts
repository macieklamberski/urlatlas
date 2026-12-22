import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { tenant: ['bloggo.nu'] }

// A post sits one segment deep. Each feed URL reads as the page of what it follows.
const pages = urlRows([
  // The about page belongs to the blog, not to a post.
  { key: 'blog', main: '{scheme}://{host}/about' },
  { key: 'blog', main: '{scheme}://{host}/feed/' },
  {
    key: 'post',
    main: '{scheme}://{host}/{slug}',
    aliases: ['{scheme}://{host}/{slug}/feed/'],
  },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const bloggo = definePageUrls(pages, {
  hosts,
  lenient: { trailingSlash: true, textCase: true },
})
