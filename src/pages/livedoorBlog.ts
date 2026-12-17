import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

export const hosts = { tenant: ['blog.jp', 'doorblog.jp', 'ldblog.jp', 'livedoor.biz'] }

export const checks = { category: digitsRegex }

const pages = urlRows([
  { key: 'category', main: '{scheme}://{blog}.{domain}/archives/cat_{category}.html' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
])

export const livedoorBlog = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
