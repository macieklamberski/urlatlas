import { isHostOrSubdomainOf } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// Wix Studio serves its free sites the same way, under a path on `{account}.wixstudio.com`.
export const hosts = { tenant: ['wixsite.com', 'wixstudio.com'] }

// A site on its own domain is any host but an account host.
const isCustomDomain = (host: string): boolean => {
  return !isHostOrSubdomainOf(`https://${host}`, hosts.tenant)
}

const checks = { host: isCustomDomain }

// A free site lives under a path on its account host, whose root answers 404. A site on its own
// domain is read only on any host, and its feed sits at the root whatever the path.
const pages = urlRows([
  { key: 'freeSite', main: '{scheme}://{account}.{domain}/{site}{/tail*}' },
  // Every site loads its scripts from static.parastorage.com, on a custom domain too.
  { key: 'asset', main: '{scheme}://static.parastorage.com{/tail*}' },
  { key: 'site', main: '{scheme}://{host}{/tail*}' },
])

export const wix = definePageUrls(pages, {
  hosts: { ...hosts, exact: ['static.parastorage.com'] },
  checks,
})
