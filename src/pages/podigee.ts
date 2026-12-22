import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { tenant: ['podigee.io'] }

const pages = urlRows([{ key: 'podcast', main: '{scheme}://{host}{/tail*}' }])

export const podigee = definePageUrls(pages, {
  hosts,
  // The access of one subscriber to a private feed. The `token` of a private show stays, since its
  // page opens only with it.
  tokenParams: ['auth'],
})
