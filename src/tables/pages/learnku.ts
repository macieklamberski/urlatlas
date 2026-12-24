import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['learnku.com', 'www.learnku.com'] }

// The site's feed reads as the home page.
const pages = urlRows([
  { key: 'home', main: '{scheme}://learnku.com', aliases: ['{scheme}://learnku.com/feed'] },
  { key: 'community', main: '{scheme}://learnku.com/{community}{/tail*}' },
])

export const learnku = definePageUrls(pages)
