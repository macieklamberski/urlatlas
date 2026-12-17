import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

// The session cookie is scoped to the install root, which a page is read under.
const pages = urlRows([{ key: 'site', main: '{scheme}://{host}{/base*}{/tail*}' }])

export const yeswiki = definePageUrls(pages)
