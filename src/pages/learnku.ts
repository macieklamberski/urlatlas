import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['learnku.com', 'www.learnku.com'] }

const pages = urlRows([
  { key: 'home', main: '{scheme}://learnku.com' },
  { key: 'community', main: '{scheme}://learnku.com/{community}{/tail*}' },
])

export const learnku = definePageUrls(pages)
