import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['mystrikingly.com'] }

const pages = urlRows([
  { key: 'site', main: '{scheme}://{host}/', aliases: ['{scheme}://{host}{/tail*}'] },
])

export const strikingly = definePageUrls(pages, { hosts })
