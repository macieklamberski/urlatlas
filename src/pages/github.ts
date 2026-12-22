import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

export const hosts = { exact: ['github.com', 'www.github.com'] }

// A user or organization name carries no dot, so a dotted segment such as robots.txt is a file.
export const checks = { owner: dotlessRegex }

// An organization page under /orgs is the page of that owner. A tree or blob path the rows above
// do not read, as `/tree/main/src`, falls to the open repository row.
const pages = urlRows([
  {
    key: 'discussions',
    main: '{scheme}://github.com/orgs/{org}/discussions/categories/{category}{/tail*}',
    aliases: ['{scheme}://github.com/orgs/{org}/discussions/categories/{category}.atom'],
  },
  {
    key: 'discussions',
    main: '{scheme}://github.com/orgs/{org}/discussions{/tail*}',
    aliases: ['{scheme}://github.com/orgs/{org}/discussions.atom'],
  },
  {
    key: 'user',
    main: '{scheme}://github.com/{owner}',
    aliases: [
      '{scheme}://github.com/{owner}.atom',
      '{scheme}://github.com/{owner}.private.atom',
      '{scheme}://github.com/{owner}.private.atom?token={token}',
    ],
  },
  { key: 'user', main: '{scheme}://github.com/orgs/{owner}{/tail*}' },
  { key: 'user', main: '{scheme}://github.com/{owner}.gpg' },
  { key: 'user', main: '{scheme}://github.com/{owner}.keys' },
  { key: 'user', main: '{scheme}://github.com/{owner}.png' },
  {
    key: 'repo-wiki',
    main: '{scheme}://github.com/{owner}/{repo}/wiki{/tail*}',
    aliases: ['{scheme}://github.com/{owner}/{repo}/wiki.atom'],
  },
  {
    key: 'repo-discussions',
    main: '{scheme}://github.com/{owner}/{repo}/discussions/categories/{category}{/tail*}',
    aliases: ['{scheme}://github.com/{owner}/{repo}/discussions/categories/{category}.atom'],
  },
  {
    key: 'repo-discussions',
    main: '{scheme}://github.com/{owner}/{repo}/discussions{/tail*}',
    aliases: ['{scheme}://github.com/{owner}/{repo}/discussions.atom'],
  },
  {
    key: 'repo',
    main: '{scheme}://github.com/{owner}/{repo}/tree/{branch}',
    aliases: [
      '{scheme}://github.com/{owner}/{repo}/commits/{branch}',
      '{scheme}://github.com/{owner}/{repo}/commits/{branch}.atom',
    ],
  },
  {
    key: 'repo',
    main: '{scheme}://github.com/{owner}/{repo}/blob/{branch}{/path*}',
    aliases: [
      '{scheme}://github.com/{owner}/{repo}/commits/{branch}{/path*}',
      '{scheme}://github.com/{owner}/{repo}/commits/{branch}{/path*}.atom',
    ],
  },
  { key: 'repo', main: '{scheme}://github.com/{owner}/{repo}{/tail*}' },
])

export const github = definePageUrls(pages, {
  checks,
  lenient: { trailingSlash: true, textCase: true },
})
