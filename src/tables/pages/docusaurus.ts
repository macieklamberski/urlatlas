import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

const pages = urlRows([{ key: 'site', main: '{scheme}://{host}{/base*}{/tail*}' }])

export const docusaurus = definePageUrls(pages)
