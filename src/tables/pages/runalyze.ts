import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['runalyze.com'] }

const pages = urlRows([
  {
    key: 'athlete',
    main: '{scheme}://runalyze.com/athlete/{user}',
    aliases: ['{scheme}://runalyze.com/athlete/{user}/feed'],
  },
  {
    key: 'home',
    main: '{scheme}://runalyze.com/',
    aliases: ['{scheme}://runalyze.com{/tail*}'],
  },
])

export const runalyze = definePageUrls(pages, {
  lenient: { trailingSlash: true, valueCase: ['user'] },
})
