import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['ocnk.net'] }

const pageHosts = { subdomain: hosts.tenant, tenant: hosts.tenant }

// A shop sits on a tenant host or on its own domain. Any other host of ocnk.net is the platform's
// own.
const pages = urlRows([
  { key: 'shop', main: '{scheme}://{shop}.{domain}{/tail*}' },
  // Every shop template loads the cart script from its `/res/{template}/js/` folder, on its own
  // domain too: `ocnk.js` in the PC templates, `pack/ocnk-min.js` in the responsive ones.
  { key: 'asset', main: '{scheme}://{host}/res/{template}/js/ocnk.js' },
  { key: 'asset', main: '{scheme}://{host}/res/{template}/js/pack/ocnk-min.js' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}' },
])

export const ocnk = definePageUrls(pages, {
  hosts: pageHosts,
  lenient: { textCase: true },
})
