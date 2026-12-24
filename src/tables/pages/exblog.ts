import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['exblog.jp'] }

export const checks = { category: digitsRegex }

const pages = urlRows([
  { key: 'category', main: '{scheme}://{blog}.{domain}/i{category}{/tail*}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
])

export const exblog = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
