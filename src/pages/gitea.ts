import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['codeberg.org', 'www.codeberg.org', 'gitea.com', 'www.gitea.com'] }

// A Gitea name never starts with a dot, so `/.rss` names no user.
const noLeadingDotRegex = /^[^.].*$/

const checks = { owner: noLeadingDotRegex }

// A branch name can contain a slash, as in v11.0/forgejo, and only Gitea knows where it ends, so
// the branch and the file path behind it are read as one value.
const pages = urlRows([
  { key: 'repo', main: '{scheme}://{host}{/base*}/{owner}/{repo}/src/branch{/branchPath*}' },
  { key: 'repo', main: '{scheme}://{host}{/base*}/{owner}/{repo}/commits/branch{/branchPath*}' },
  { key: 'repo', main: '{scheme}://{host}{/base*}/{owner}/{repo}{/tail*}' },
  { key: 'user', main: '{scheme}://{host}{/base*}/{owner}.atom' },
  { key: 'user', main: '{scheme}://{host}{/base*}/{owner}.gpg' },
  { key: 'user', main: '{scheme}://{host}{/base*}/{owner}.keys' },
  { key: 'user', main: '{scheme}://{host}{/base*}/{owner}.png' },
  { key: 'user', main: '{scheme}://{host}{/base*}/{owner}.rss' },
  { key: 'user', main: '{scheme}://{host}{/base*}/{owner}' },
])

export const gitea = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { textCase: true, trailingSlash: true },
})
