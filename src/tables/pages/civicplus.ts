import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// Every site loads its layout scripts from this folder.
const pages = urlRows([{ key: 'asset', main: '{scheme}://{host}/Areas/Layout/Assets{/tail*}' }])

export const civicplus = definePageUrls(pages, { lenient: { textCase: true } })
