import type { UrlHostCheck } from 'urlmason'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { getBrandDomainCheck } from '../../utils/urls.js'

const isBrand = getBrandDomainCheck(['over-blog', 'overblog'])

export const isOwnDomain = (domain: string): boolean => {
  return isBrand(domain) || domain === 'over.blog'
}

// A tenant name may hold dots, as imam.almahdi.over-blog.com, which redirects to the same path on
// imam-almahdi.over-blog.com. So every host under a tenant reads as the tenant, and the apex and
// www stay unread.
const isTenantHost: UrlHostCheck = (host) => {
  const dot = host.indexOf('.')

  return host.slice(0, dot) !== 'www' && isOwnDomain(host.slice(dot + 1))
}

export const hosts = { tenant: [isBrand, 'over.blog'], subdomain: [isTenantHost] }

const pages = urlRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const overblog = definePageUrls(pages, { hosts })
