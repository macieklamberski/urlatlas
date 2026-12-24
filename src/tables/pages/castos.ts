import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { alphanumericRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['castos.com'] }

// A feed id is letters and digits.
export const checks = { feedId: alphanumericRegex }

// The feed host serves every show by an opaque id, so its label names no show.
const pages = urlRows([
  { key: 'feedHost', main: '{scheme}://feeds.castos.com{/tail*}' },
  { key: 'show', main: '{scheme}://{slug}.{domain}{/tail*}' },
])

export const castos = definePageUrls(pages, { hosts, checks })
