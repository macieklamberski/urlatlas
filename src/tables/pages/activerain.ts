import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

export const hosts = { exact: ['activerain.com', 'www.activerain.com'] }

// A later page of a blog is linked as `/blogs/{blog}.html?page=2`.
const checks = { blog: dotlessRegex }

// A member has one name for the blog and for the profile. A post names its blog only on its page.
const pages = urlRows([
  {
    key: 'blog',
    main: '{scheme}://activerain.com/blogs/{blog}',
    aliases: [
      '{scheme}://activerain.com/blogs/{blog}{/tail*}',
      '{scheme}://activerain.com/blogs/{blog}.html',
      '{scheme}://activerain.com/profile/{blog}{/tail*}',
    ],
  },
  {
    key: 'home',
    main: '{scheme}://activerain.com/',
    aliases: [
      '{scheme}://activerain.com/blogs',
      '{scheme}://activerain.com/bloghome',
      '{scheme}://activerain.com/index.rss',
      '{scheme}://activerain.com/index.rss.xml',
    ],
  },
])

export const activerain = definePageUrls(pages, { checks, lenient: { trailingSlash: true } })
