import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = {
  exact: ['blog.livedoor.jp'],
  tenant: ['blog.jp', 'doorblog.jp', 'ldblog.jp', 'livedoor.biz', 'livedoor.blog'],
}

// A blog on the shared host names itself in the path, as `blog.livedoor.jp/alice/`.
const pages = urlRows([
  {
    key: 'category',
    main: '{scheme}://{blog}.{domain}/archives/cat_{category}.html',
    aliases: ['{scheme}://{blog}.{domain}/archives/cat_{category}.xml'],
  },
  {
    key: 'category',
    main: 'http://blog.livedoor.jp/{blog}/archives/cat_{category}.html',
    aliases: ['http://blog.livedoor.jp/{blog}/archives/cat_{category}.xml'],
  },
  { key: 'blog', main: 'http://blog.livedoor.jp/{blog}{/tail*}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
])

export const livedoorBlog = definePageUrls(pages, { hosts, lenient: { textCase: true } })
