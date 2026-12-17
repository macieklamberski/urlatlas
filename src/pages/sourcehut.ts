import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['git.sr.ht'] }

const commitHashRegex = /^[0-9a-f]{40}$/i

export const checks = { hash: commitHashRegex }

// A repository sits on the git host and a project on the apex, both under the owner. The owner's
// own page is the same on the apex and on the service hosts.
const pages = urlRows([
  { key: 'repo', main: 'https://git.sr.ht/~{owner}/{repo}{/tail*}' },
  { key: 'project', main: 'https://sr.ht/~{owner}/{project}{/tail*}' },
  {
    key: 'user',
    main: 'https://sr.ht/~{owner}',
    aliases: ['https://git.sr.ht/~{owner}', 'https://todo.sr.ht/~{owner}'],
  },
])

export const sourcehut = definePageUrls(pages, { checks, lenient: { trailingSlash: true } })
