import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['pika.page'] }

const pages = urlRows([
  { key: 'tag', main: '{scheme}://{host}/tag/{tag}{/tail*}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const pika = definePageUrls(pages, { hosts, lenient: { textCase: true } })
