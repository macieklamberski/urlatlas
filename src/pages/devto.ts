import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['dev.to', 'www.dev.to'] }

// An owner, a user or an organization, is named in letters, digits, underscores and hyphens.
const ownerRegex = /^[a-z0-9_-]+$/i

export const checks = { owner: ownerRegex }

// An article sits under its author, a user or an organization, so any deeper page is the owner's.
const pages = urlRows([
  { key: 'home', main: '{scheme}://dev.to' },
  { key: 'latest', main: '{scheme}://dev.to/latest' },
  { key: 'tag', main: '{scheme}://dev.to/t/{tag}{/tail*}' },
  { key: 'profile', main: '{scheme}://dev.to/{owner}{/tail*}' },
])

export const devto = definePageUrls(pages, {
  checks,
  lenient: { trailingSlash: true, textCase: true },
})
