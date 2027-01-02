import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { wordOrHyphenRegex } from '../../utils/urls.js'

export const hosts = { exact: ['tradevenue.se'] }

// An old feed address holds the display name, whose spaces and accents the new one drops.
export const checks = { user: wordOrHyphenRegex }

const pages = urlRows([
  {
    key: 'user',
    main: '{scheme}://tradevenue.se/@{user}',
    aliases: [
      '{scheme}://tradevenue.se/user/{user}/rss',
      '{scheme}://tradevenue.se/@{user}{/tail*}',
    ],
  },
  {
    key: 'home',
    main: '{scheme}://tradevenue.se/',
    aliases: ['{scheme}://tradevenue.se{/tail*}'],
  },
])

export const tradevenue = definePageUrls(pages, {
  checks,
  lenient: { trailingSlash: true, valueCase: ['user'] },
})
