import type { UrlReadOptions } from 'urlmason'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { readPlusAsSpace } from '../../utils/values.js'

export const hosts = { tenant: ['squarespace.com'] }

// A first segment names a collection, and a category or tag page filters it by path or by query. A
// category wins over a tag where a page names both.
const pages = urlRows([
  { key: 'category', main: '{scheme}://{host}/{collection}/category/{category}{/tail*}' },
  { key: 'category', main: '{scheme}://{host}/{collection}{/tail*}?category={category}' },
  { key: 'tag', main: '{scheme}://{host}/{collection}/tag/{tag}{/tail*}' },
  { key: 'tag', main: '{scheme}://{host}/{collection}{/tail*}?tag={tag}' },
  { key: 'collection', main: '{scheme}://{host}/{collection}{/tail*}' },
])

// A category or tag path reads as the query does, `+` as a space: `/category/Bible+Talks` and
// `?category=Bible+Talks` list `Bible Talks`.
export const valueNames = ['category', 'tag']

const pageTable = definePageUrls(pages, { hosts, lenient: { textCase: true } })

const readPageUrl = (url: string, options?: UrlReadOptions) => {
  return readPlusAsSpace(pageTable.readUrl(url, options), valueNames)
}

export const squarespace = { ...pageTable, readUrl: readPageUrl } as const
