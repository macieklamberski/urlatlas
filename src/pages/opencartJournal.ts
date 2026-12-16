import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

// OpenCart prints the store root as `<base href>`, and the store is the folder that link sits in,
// with a last segment that ends in no slash read as a file.
const pages = urlRows([
  { key: 'store', main: '{scheme}://{host}{/base*}/' },
  { key: 'store', main: '{scheme}://{host}{/base*}/{file}' },
])

export const opencartJournal = definePageUrls(pages)
