import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['svbtle.com'] }

// `www.svbtle.com/feed` answers 200 with an HTML page, and `svbtle.com/{user}/feed` does not exist,
// so the platform's own site is no blog.
const pages = urlRows([{ key: 'platform', main: '{scheme}://svbtle.com{/tail*}' }])

export const svbtle = definePageUrls(pages, { hosts })
