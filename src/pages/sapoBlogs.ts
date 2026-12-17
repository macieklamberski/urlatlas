import type { UrlReadOptions } from 'urlmason'
import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'
import { readPlusAsSpace } from '../utils/values.js'

export const hosts = { tenant: ['blogs.sapo.pt'] }

// A post page ends in its id, as /a-new-address-1234567 or /12345.html. A tag can hold a slash,
// and the later pages of its listing name it in the query of the home page.
const pages = urlRows([
  {
    key: 'post',
    main: '{scheme}://{blog}.{domain}/{slug}-{postId}',
    aliases: ['{scheme}://{blog}.{domain}/{postId}.html'],
    checks: { postId: digitsRegex },
  },
  // A tag can hold a slash, so a trailing slash takes a row of its own to stay out of the tag.
  { key: 'tag', main: '{scheme}://{blog}.{domain}/tag/{+tag}/' },
  { key: 'tag', main: '{scheme}://{blog}.{domain}/tag/{+tag}' },
  { key: 'tag', main: '{scheme}://{blog}.{domain}?tag={tag}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
])

const pageTable = definePageUrls(pages, { hosts, lenient: { textCase: true, trailingSlash: true } })

// A tag path writes a space as `+`, and the tag feed names the tag in the query.
const readPageUrl = (url: string, options?: UrlReadOptions) => {
  return readPlusAsSpace(pageTable.readUrl(url, options), ['tag'])
}

/** @deprecated SAPO Blogs closed and answers 410 on every page. Removed in the next major. */
export const sapoBlogs = { ...pageTable, readUrl: readPageUrl } as const
