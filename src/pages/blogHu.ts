import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

export const hosts = { exact: ['blog.hu', 'www.blog.hu'], tenant: ['blog.hu'] }

// A post path is dated: a four-digit year, then a two-digit month and day.
const yearRegex = /^\d{4}$/
const twoDigitsRegex = /^\d{2}$/

export const checks = {
  year: yearRegex,
  month: twoDigitsRegex,
  day: twoDigitsRegex,
  userId: digitsRegex,
}

// A user's page sits on the apex. A post page of a blog is dated, /{year}/{month}/{day}/{slug},
// and a tag page lists the posts with one tag.
const pages = urlRows([
  { key: 'user', main: '{scheme}://blog.hu/user/{userId}{/tail*}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}/{year}/{month}/{day}/{slug}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}/tags/{tag}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
])

export const blogHu = definePageUrls(pages, {
  hosts: { tenant: hosts.tenant },
  checks,
  // The signature of a user feed for one reader.
  tokenParams: ['token'],
  lenient: { textCase: true, trailingSlash: true },
})
