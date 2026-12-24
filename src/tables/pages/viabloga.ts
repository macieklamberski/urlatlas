import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['viabloga.com'] }

// A category name carries no dot: its page is `/{category}.shtml`.
export const checks = { category: dotlessRegex }

const pages = urlRows([
  { key: 'category', main: '{scheme}://{host}/{category}.shtml' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const viabloga = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
