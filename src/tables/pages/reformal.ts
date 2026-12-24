import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['reformal.ru', 'idea.informer.com'] }

const pages = urlRows([{ key: 'project', main: '{scheme}://{host}{/tail*}' }])

export const reformal = definePageUrls(pages, { hosts })
