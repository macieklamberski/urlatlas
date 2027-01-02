import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['www.ketabnak.com', 'ketabnak.com'] }

const pages = urlRows([
  {
    key: 'category',
    main: '{scheme}://www.ketabnak.com/cat/{categoryId}',
    aliases: [
      '{scheme}://www.ketabnak.com/cat/{categoryId}{/tail*}',
      '{scheme}://www.ketabnak.com/rss?subcat={categoryId}',
      '{scheme}://www.ketabnak.com/rss/index.php?subcat={categoryId}',
    ],
  },
  { key: 'home', main: '{scheme}://www.ketabnak.com{/tail*}' },
])

export const ketabnak = definePageUrls(pages, { hosts, lenient: { trailingSlash: true } })
