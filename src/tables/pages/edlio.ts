import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['edlio.com'] }

// A news category id and a class id are digits.
export const checks = { categoryId: digitsRegex, classId: digitsRegex }

// A school runs on its own domain, and a class page names the class.
const pages = urlRows([
  { key: 'class', main: '{scheme}://{host}/apps/classes/{classId}{/tail*}' },
  // Every school page loads this list script from its own domain.
  { key: 'asset', main: '{scheme}://{host}/apps/js/common/list-pack.js' },
])

export const edlio = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { textCase: true, tenantWww: true },
})
