import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

// Business blogs sit under blog.blogspirit-business.com, which comes before its parent so their
// name reads as one label.
export const hosts = {
  tenant: [
    'hautetfort.com',
    'blogspirit.com',
    'blog.blogspirit-business.com',
    'blogspirit-business.com',
  ],
}

// A category page sits one segment deep or under /archives/category. A dotted segment is a file.
const pages = urlRows([
  { key: 'category', main: '{scheme}://{blog}.{domain}/archives/category/{category}{/tail*}' },
  {
    key: 'category',
    main: '{scheme}://{blog}.{domain}/{category}',
    checks: { category: dotlessRegex },
  },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
])

export const hautetfort = definePageUrls(pages, {
  hosts,
  lenient: { trailingSlash: true, textCase: true },
})
