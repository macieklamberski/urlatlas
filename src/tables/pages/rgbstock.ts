import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { getBrandDomainCheck } from '../../utils/urls.js'

export const hosts = { exact: [getBrandDomainCheck('rgbstock', { subdomains: ['', 'www'] })] }

const pages = urlRows([
  {
    key: 'user',
    main: '{scheme}://{host}/user/{user}',
    aliases: [
      '{scheme}://{host}/user/{user}{/tail*}',
      '{scheme}://{host}/gallery/{user}{/tail*}',
      '{scheme}://{host}/rss/{user}',
    ],
  },
])

export const rgbstock = definePageUrls(pages, { hosts, lenient: { trailingSlash: true } })
