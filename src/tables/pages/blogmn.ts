import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['blogmn.net', 'www.blogmn.net'], tenant: ['blogmn.net'] }

// A post, a category and an archive of a blog read as the blog.
const pages = urlRows([
  {
    key: 'home',
    main: '{scheme}://www.blogmn.net/home',
    aliases: [
      '{scheme}://www.blogmn.net/',
      '{scheme}://www.blogmn.net/rss/',
      '{scheme}://www.blogmn.net/feeds/posts/',
    ],
  },
  { key: 'blog', main: '{scheme}://{host}/', aliases: ['{scheme}://{host}{/tail*}'] },
])

export const blogmn = definePageUrls(pages, {
  hosts: { tenant: hosts.tenant },
  lenient: { trailingSlash: true },
})
