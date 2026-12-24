import type { UrlTableOptions } from 'urlmason'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// A blog is one label under fc2.net.
export const hosts = { tenant: ['fc2.net'] }

// A blog on fc2.com is one label under blog.fc2.com or a numbered blog{n}.fc2.com.
const blogDomainRegex = /^blog\d*\.fc2\.com$/i

// A category is named by its number, as in /blog-category-12.html, and so is a later page of it.
export const checks = { category: digitsRegex, pageNumber: digitsRegex }

export const options: UrlTableOptions = { hosts: { tenant: [...hosts.tenant, blogDomainRegex] } }

// A category page and its later pages, /blog-category-{n}.html and /blog-category-{n}-{page}.html.
// A tag page names its tag in `tag`, on any path.
const pages = urlRows([
  {
    key: 'category',
    main: '{scheme}://{host}/blog-category-{category}.html',
    aliases: ['{scheme}://{host}/blog-category-{category}-{pageNumber}.html'],
  },
  { key: 'tag', main: '{scheme}://{host}{/tail*}?tag={tag}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}?no={postId}', checks: { postId: digitsRegex } },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const fc2 = definePageUrls(pages, { ...options, checks, lenient: { textCase: true } })
