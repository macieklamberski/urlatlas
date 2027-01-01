import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

// A first segment with a dot in it is a page of the site, as `/help.php`, never a blog.
const checks = { blog: dotlessRegex }

const pages = urlRows([
  {
    key: 'blog',
    main: '{scheme}://www.bloggen.be/{blog}/',
    aliases: ['{scheme}://www.bloggen.be/{blog}{/tail*}'],
  },
  {
    key: 'home',
    main: '{scheme}://www.bloggen.be/',
    aliases: [
      '{scheme}://www.bloggen.be/toplijsten_blog_blogs_bloggen.php',
      '{scheme}://www.bloggen.be/top_100.rss',
      '{scheme}://www.bloggen.be/laatst_bijgewerkt.rss',
    ],
  },
])

export const bloggen = definePageUrls(pages, {
  checks,
  lenient: { trailingSlash: true, valueCase: ['blog'] },
})
