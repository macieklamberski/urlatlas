import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = {
  tenant: [
    'hatenablog.com',
    'hatenablog.jp',
    'hateblo.jp',
    'hatenadiary.com',
    'hatenadiary.jp',
    'hatenadiary.org',
  ],
}

const pages = urlRows([
  { key: 'category', main: '{scheme}://{host}/archive/category/{category}{/tail*}' },
  { key: 'author', main: '{scheme}://{host}/archive/author/{author}{/tail*}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const hatenablog = definePageUrls(pages, { hosts, lenient: { textCase: true } })
