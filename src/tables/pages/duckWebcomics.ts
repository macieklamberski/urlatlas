import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { wordRegex } from '../../utils/urls.js'

export const hosts = { exact: ['theduckwebcomics.com', 'www.theduckwebcomics.com'] }

// A comic name is letters, digits and underscores, so favicon.ico is no comic.
export const checks = { comic: wordRegex }

const pages = urlRows([{ key: 'comic', main: '{scheme}://{host}/{comic}{/tail*}' }])

export const duckWebcomics = definePageUrls(pages, { hosts, checks })
