import { isHostOf } from 'trousse'
import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { dotlessRegex, getRegionHostCheck } from '../utils/urls.js'

export const hosts = { exact: ['pinterest.com', 'www.pinterest.com'], tenant: ['pinterest.com'] }

// A country site such as pinterest.co.uk redirects to its label on pinterest.com, uk.pinterest.com,
// which serves the same profiles and boards.
const countryHostCheck = getRegionHostCheck('pinterest.com')

const isPinterestHost = (host: string): boolean => {
  return isHostOf(`https://${host}`, hosts.exact) || countryHostCheck(host)
}

export const checks = { host: isPinterestHost }

// A Pinterest name carries no dot, so a dotted segment such as robots.txt is a file of the site.
const pages = urlRows([
  // A profile's tabs are fixed routes, not boards, and build to the profile itself.
  {
    key: 'user',
    main: '{scheme}://{host}/{username}',
    aliases: [
      '{scheme}://{host}/{username}/feed.rss',
      '{scheme}://{host}/{username}/_saved{/tail*}',
      '{scheme}://{host}/{username}/_created{/tail*}',
      '{scheme}://{host}/{username}/pins{/tail*}',
      '{scheme}://{host}/{username}/boards{/tail*}',
      '{scheme}://{host}/{username}/followers{/tail*}',
      '{scheme}://{host}/{username}/following{/tail*}',
    ],
    checks: { username: dotlessRegex },
  },
  {
    key: 'board',
    main: '{scheme}://{host}/{username}/{board}{/tail*}',
    aliases: ['{scheme}://{host}/{username}/{board}.rss'],
    checks: { username: dotlessRegex },
  },
])

export const pinterest = definePageUrls(pages, { hosts, checks, lenient: { trailingSlash: true } })
