import { isAnyOf, isLocale } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['estranky.cz', 'estranky.sk'] }

// Every template loads its stylesheet and `ui.js` from an asset host such as `s3b.estranky.cz`, on
// a custom domain too.
const assetHostRegex = /^s3[a-z]\.(?:estranky\.(?:cz|sk)|eoldal\.hu)$/i

// The apex and `www` run Estranky itself.
const platformHosts = ['estranky.cz', 'estranky.sk', 'www.estranky.cz', 'www.estranky.sk']

const pageHosts = { exact: [...platformHosts, assetHostRegex], tenant: hosts.tenant }

const isPlatformHost = (host: string): boolean => {
  return isAnyOf(host, platformHosts)
}

export const checks = { language: isLocale }

const pages = urlRows([
  { key: 'asset', main: '{scheme}://{host}{/tail*}', checks: { host: assetHostRegex } },
  { key: 'site', main: '{scheme}://{site}.{domain}{/tail*}' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}', checks: { host: isPlatformHost } },
  // A site on its own domain is known only by its markers, so it reads only on any host.
  { key: 'site', main: '{scheme}://{host}{/tail*}' },
])

export const estranky = definePageUrls(pages, {
  hosts: pageHosts,
  checks,
})
