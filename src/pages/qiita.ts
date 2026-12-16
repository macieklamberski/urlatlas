import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['qiita.com', 'www.qiita.com'] }

const pages = urlRows([
  { key: 'tag', main: 'https://qiita.com/tags/{tag}{/tail*}' },
  { key: 'organization', main: 'https://qiita.com/organizations/{organization}{/tail*}' },
  { key: 'popularItems', main: 'https://qiita.com/popular-items{/tail*}' },
  // Qiita Zine.
  { key: 'officialColumns', main: 'https://qiita.com/official-columns{/tail*}' },
  { key: 'user', main: 'https://qiita.com/{username}{/tail*}' },
])

export const qiita = definePageUrls(pages, { lenient: { textCase: true } })
