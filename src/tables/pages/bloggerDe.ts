import type { UrlReadOptions } from 'urlmason'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { readPlusAsSpace } from '../../utils/values.js'

export const hosts = { tenant: ['blogger.de'] }

const pages = urlRows([
  { key: 'topic', main: '{scheme}://{blog}.{domain}/topics/{topic}{/tail*}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
])

const pageTable = definePageUrls(pages, { hosts })

// A topic path writes a space as `+`, as `/topics/Best+of+2006/`, and the topic feed names it in
// the query.
const readPageUrl = (url: string, options?: UrlReadOptions) => {
  return readPlusAsSpace(pageTable.readUrl(url, options), ['topic'])
}

export const bloggerDe = { ...pageTable, readUrl: readPageUrl } as const
