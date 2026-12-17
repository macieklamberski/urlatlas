import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { tenant: ['lepodcast.fr'] }

const pages = urlRows([{ key: 'show', main: '{scheme}://{host}{/tail*}' }])

export const podcloud = definePageUrls(pages, { hosts })
