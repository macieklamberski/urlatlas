import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { getBrandDomainCheck } from '../../utils/urls.js'

export const hosts = { exact: [getBrandDomainCheck('dasauge')] }

// Every page of the site offers the same site-wide feeds.
const pages = urlRows([{ key: 'home', main: '{scheme}://{host}{/tail*}' }])

export const dasauge = definePageUrls(pages, { hosts })
