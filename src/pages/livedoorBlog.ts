import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

export const hosts = {
  tenant: ['blog.jp', 'doorblog.jp', 'ldblog.jp', 'livedoor.biz', 'livedoor.blog'],
}

// Only the feed table checks the category, so a category page reads with any id.
export const checks = { category: digitsRegex }

const pages = urlRows([
  { key: 'category', main: '{scheme}://{blog}.{domain}/archives/cat_{category}.html' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
])

export const livedoorBlog = definePageUrls(pages, { hosts, lenient: { textCase: true } })
