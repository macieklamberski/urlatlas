import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['dev.to', 'www.dev.to'] }

// An owner, a user or an organization, is named in letters, digits, underscores and hyphens.
const ownerRegex = /^[a-z0-9_-]+$/i

export const checks = { owner: ownerRegex }

// An article sits under its author, a user or an organization, so any deeper page is the owner's.
// Each feed URL reads as the page of what it follows.
const pages = urlRows([
  {
    key: 'home',
    main: '{scheme}://dev.to',
    aliases: ['{scheme}://dev.to/feed', '{scheme}://dev.to/rss', '{scheme}://dev.to/feed.rss'],
  },
  {
    key: 'latest',
    main: '{scheme}://dev.to/latest',
    aliases: ['{scheme}://dev.to/feed/latest', '{scheme}://dev.to/feed/latest.rss'],
  },
  {
    key: 'tag',
    main: '{scheme}://dev.to/t/{tag}{/tail*}',
    aliases: [
      '{scheme}://dev.to/tag/{tag}{/tail*}',
      '{scheme}://dev.to/feed/tag/{tag}',
      '{scheme}://dev.to/feed/tag/{tag}.rss',
    ],
  },
  {
    key: 'profile',
    main: '{scheme}://dev.to/{owner}{/tail*}',
    aliases: ['{scheme}://dev.to/feed/{owner}', '{scheme}://dev.to/feed/{owner}.rss'],
  },
])

export const devto = definePageUrls(pages, {
  checks,
  lenient: { trailingSlash: true, textCase: true },
})
