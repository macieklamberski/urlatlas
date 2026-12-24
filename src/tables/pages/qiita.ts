import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['qiita.com', 'www.qiita.com'] }

const pages = urlRows([
  { key: 'tag', main: '{scheme}://qiita.com/tags/{tag}{/tail*}' },
  { key: 'organization', main: '{scheme}://qiita.com/organizations/{organization}{/tail*}' },
  { key: 'popularItems', main: '{scheme}://qiita.com/popular-items{/tail*}' },
  // Qiita Zine.
  { key: 'officialColumns', main: '{scheme}://qiita.com/official-columns{/tail*}' },
  { key: 'user', main: '{scheme}://qiita.com/{username}{/tail*}' },
])

export const qiita = definePageUrls(pages, { lenient: { textCase: true } })
