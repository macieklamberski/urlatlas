import { isSubdomainOf } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['gcs-web.com'] }

// A site on its own domain loads its assets from its own bucket under /sites/g/files.
const bucketRegex = /^knoqqb\d+$/i

const isTenantHost = (host: string): boolean => {
  return isSubdomainOf(`https://${host}`, hosts.tenant)
}

// The apex and `www` are the vendor's own site.
const pages = urlRows([
  { key: 'site', main: '{scheme}://{host}{/tail*}', checks: { host: isTenantHost } },
  { key: 'platform', main: '{scheme}://gcs-web.com{/tail*}' },
  {
    key: 'asset',
    main: '{scheme}://{host}/sites/g/files/{bucket}{/tail*}',
    checks: { bucket: bucketRegex },
  },
])

export const gcsWeb = definePageUrls(pages, { hosts, lenient: { textCase: true } })
