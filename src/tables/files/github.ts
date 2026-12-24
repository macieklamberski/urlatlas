import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { dotlessRegex } from '../../utils/urls.js'

const hosts = { exact: ['github.com', 'www.github.com', 'raw.githubusercontent.com'] }

const checks = { owner: dotlessRegex }

// `raw.githubusercontent.com` serves a public repository's file, and the file's page answers with
// it on its `/raw/` route, as the page's `?raw=true` does.
const files = urlRows([
  {
    key: 'repo',
    main: '{scheme}://raw.githubusercontent.com/{owner}/{repo}/{branch}{/path*}',
    aliases: [
      '{scheme}://raw.githubusercontent.com/{owner}/{repo}/{branch}{/path*}',
      '{scheme}://github.com/{owner}/{repo}/blob/{branch}{/path*}',
      '{scheme}://github.com/{owner}/{repo}/raw/{branch}{/path*}',
    ],
  },
])

const options = {
  hosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true },
}

export const github = defineTable(files, options)
