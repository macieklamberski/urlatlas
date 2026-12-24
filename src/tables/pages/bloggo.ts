import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['bloggo.nu'] }

// A post sits one segment deep. Each feed URL reads as the page of what it follows.
const pages = urlRows([
  {
    key: 'blog',
    main: '{scheme}://{host}',
    // The feed of the about page is the blog's own.
    aliases: ['{scheme}://{host}/feed/', '{scheme}://{host}/about/feed/'],
  },
  // The about page belongs to the blog, not to a post.
  { key: 'blog', main: '{scheme}://{host}/about' },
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
