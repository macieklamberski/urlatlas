import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = {
  tenant: ['blog.jp', 'doorblog.jp', 'ldblog.jp', 'livedoor.biz', 'livedoor.blog'],
}

const pages = urlRows([
  {
    key: 'category',
    main: '{scheme}://{blog}.{domain}/archives/cat_{category}.html',
    aliases: ['{scheme}://{blog}.{domain}/archives/cat_{category}.xml'],
  },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
])

export const livedoorBlog = definePageUrls(pages, { hosts, lenient: { textCase: true } })
