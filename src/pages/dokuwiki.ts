import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

// The core template links the install root as `<link rel="start">`, a folder that ends in a
// slash, so a read of that link gives the base its feeds are built under.
const pages = urlRows([{ key: 'start', main: '{scheme}://{host}{/base*}/' }])

export const dokuwiki = definePageUrls(pages)
