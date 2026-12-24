import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { alphanumericRegex } from '../../utils/urls.js'

// The content host serves a share link's file directly, and the other hosts redirect to it.
const hosts = {
  exact: ['www.dropbox.com', 'dropbox.com', 'dl.dropbox.com', 'dl.dropboxusercontent.com'],
}

const checks = { token: alphanumericRegex, rlkey: alphanumericRegex }

// A share link serves its file only with `raw=1`, and a preview page or a download for any other
// query. A link shared since 2023, under `/scl/fi/`, opens only with its `rlkey`.
const files = urlRows([
  {
    key: 'file',
    main: '{scheme}://www.dropbox.com/scl/fi/{token}/{name}?rlkey={rlkey}&raw=1',
    aliases: ['{scheme}://{host}/scl/fi/{token}/{name}?rlkey={rlkey}'],
  },
  {
    key: 'file',
    main: '{scheme}://www.dropbox.com/s/{token}/{name}?raw=1',
    aliases: ['{scheme}://{host}/s/{token}/{name}'],
  },
])

const options = {
  hosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
}

export const dropbox = defineTable(files, options)
