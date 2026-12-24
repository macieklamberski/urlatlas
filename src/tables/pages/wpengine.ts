import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { wordpressPageOptions, wordpressSitePages } from './wordpress.js'

export const hosts = { tenant: ['wpenginepowered.com', 'wpengine.com'] }

const pages = urlRows([...wordpressSitePages])

export const wpengine = definePageUrls(pages, { hosts, ...wordpressPageOptions })
