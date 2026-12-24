import { isHostOf } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex, getRegionHostCheck } from '../../utils/urls.js'

// The country domains Pinterest redirects with the path kept, to the country's label on
// pinterest.com or to www. The list is closed, as another ending can be another site, as
// pinterest.ai is.
const countryDomainRegex =
  /^(?:www\.)?pinterest\.(?:at|be|ca|ch|cl|co|co\.at|co\.in|co\.kr|co\.nz|co\.uk|com\.au|com\.bo|com\.ec|com\.mx|com\.pe|com\.py|com\.uy|com\.vn|de|dk|ec|es|fr|hu|id|ie|in|info|it|jp|kr|mx|nl|nz|pe|ph|pt|ru|se|th|tw|uk|vn)$/

export const hosts = {
  exact: ['pinterest.com', 'www.pinterest.com', countryDomainRegex],
  tenant: ['pinterest.com'],
}

// A country's label on pinterest.com, as uk.pinterest.com, serves the same profiles and boards.
const countryHostCheck = getRegionHostCheck('pinterest.com')

const isPinterestHost = (host: string): boolean => {
  return (
    isHostOf(`https://${host}`, ['pinterest.com', 'www.pinterest.com']) ||
    countryDomainRegex.test(host) ||
    countryHostCheck(host)
  )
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
