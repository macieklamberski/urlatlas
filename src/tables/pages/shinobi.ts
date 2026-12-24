import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['blog.shinobi.jp'] }

// The branded domain, its www host and a host nested under it are the platform's own.
const portalHostRegex = /^(?:www\.|(?:[a-z0-9-]+\.){2,})?blog\.shinobi\.jp$/

const pageHosts = { exact: [portalHostRegex], tenant: hosts.tenant }

// A blog is a label under the branded domain. Every blog page prints the Ninja Blog banner, whose
// logo loads from the blog's own host, on any of the platform's domains.
const pages = urlRows([
  { key: 'banner', main: '{scheme}://{host}/admin/img/blogheader_logo.png' },
  { key: 'portal', main: '{scheme}://{host}{/tail*}', checks: { host: portalHostRegex } },
  { key: 'blog', main: '{scheme}://{blog}.blog.shinobi.jp{/tail*}' },
])

export const shinobi = definePageUrls(pages, {
  hosts: pageHosts,
  lenient: { textCase: true },
})
