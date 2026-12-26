import { isAnyOf } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// Ocnk runs shops on `ocnk.net` and sells its homepage builder on three domains of its own.
const shopDomains = ['ocnk.net']
const homepageDomains = ['ocnk.me', 'salon.tm', 'style.tm']

export const hosts = { tenant: [...shopDomains, ...homepageDomains] }

const pageHosts = { subdomain: hosts.tenant, tenant: hosts.tenant }

const isHomepageDomain = (domain: string): boolean => {
  return isAnyOf(domain, homepageDomains)
}

// A shop or a homepage sits on a tenant host or on its own domain. Any other host of a tenant
// domain is the platform's own.
const pages = urlRows([
  {
    key: 'homepage',
    main: '{scheme}://{homepage}.{domain}{/tail*}',
    checks: { domain: isHomepageDomain },
  },
  { key: 'shop', main: '{scheme}://{shop}.{domain}{/tail*}' },
  // Every template loads the cart script from its `/res/{template}/js/` folder, on its own
  // domain too: `ocnk.js` in the PC templates, `pack/ocnk-min.js` in the responsive ones.
  { key: 'asset', main: '{scheme}://{host}/res/{template}/js/ocnk.js' },
  { key: 'asset', main: '{scheme}://{host}/res/{template}/js/pack/ocnk-min.js' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}' },
])

export const ocnk = definePageUrls(pages, {
  hosts: pageHosts,
  lenient: { textCase: true },
})
