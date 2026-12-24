import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['jimdofree.com', 'jimdoweb.com'] }

// Any page of a site narrowed by `?tag=` lists that tag's posts.
const pages = urlRows([{ key: 'tag', main: '{scheme}://{host}{/tail*}?tag={tag}' }])

export const jimdo = definePageUrls(pages, { hosts, lenient: { textCase: true } })
