import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['codeberg.org', 'www.codeberg.org', 'gitea.com', 'www.gitea.com'] }

// A Gitea name never starts with a dot, so `/.rss` names no user.
const noLeadingDotRegex = /^[^.].*$/

const checks = { owner: noLeadingDotRegex }

// A branch name can contain a slash, as in v11.0/forgejo, and only Gitea knows where it ends, so
// the branch and the file path behind it are read as one value.
const pages = urlRows([
  {
    key: 'repo',
    main: '{scheme}://{host}{/base*}/{owner}/{repo}/src/branch{/branchPath*}',
    aliases: [
      '{scheme}://{host}{/base*}/{owner}/{repo}/atom/branch{/branchPath*}',
      '{scheme}://{host}{/base*}/{owner}/{repo}/rss/branch{/branchPath*}',
    ],
  },
  { key: 'repo', main: '{scheme}://{host}{/base*}/{owner}/{repo}/commits/branch{/branchPath*}' },
  {
    key: 'repo',
    main: '{scheme}://{host}{/base*}/{owner}/{repo}{/tail*}',
    aliases: [
      '{scheme}://{host}{/base*}/{owner}/{repo}.atom',
      '{scheme}://{host}{/base*}/{owner}/{repo}.rss',
    ],
  },
  {
    key: 'user',
    main: '{scheme}://{host}{/base*}/{owner}',
    aliases: [
      '{scheme}://{host}{/base*}/{owner}.atom',
      '{scheme}://{host}{/base*}/{owner}.rss',
      '{scheme}://{host}{/base*}/{owner}.gpg',
      '{scheme}://{host}{/base*}/{owner}.keys',
      '{scheme}://{host}{/base*}/{owner}.png',
    ],
  },
])

export const gitea = definePageUrls(pages, {
  hosts,
  checks,
  // The private tokens of an account.
  tokenParams: ['token', 'access_token'],
  lenient: { textCase: true, trailingSlash: true },
})
