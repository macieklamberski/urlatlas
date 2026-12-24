import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = {
  tenant: [
    'air-nifty.com',
    'cocolog-nifty.com',
    'cocolog-tnc.com',
    'cocolog-wbs.com',
    'moe-nifty.com',
    'tea-nifty.com',
    'txt-nifty.com',
    'way-nifty.com',
  ],
}

// A blog path holds no dot: a first segment with one is an uploaded file or the `.shared` assets.
const blogRegex = /^[^/.]+$/

export const checks = { blog: blogRegex }

// A first segment names one of the account's blogs, and the home page names none.
const pages = urlRows([
  { key: 'blog', main: '{scheme}://{host}/{blog}{/tail*}' },
  { key: 'home', main: '{scheme}://{host}{/tail*}' },
])

export const cocolog = definePageUrls(pages, { hosts, checks })
