import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// Every page head links the wiki's RSD document under its script path, whatever the skin, so the
// link names the folder the feeds sit in.
const pages = urlRows([{ key: 'rsd', main: '{scheme}://{host}{/base*}/api.php?action=rsd' }])

export const mediawiki = definePageUrls(pages, { lenient: { textCase: true } })
