import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// The frontend serves the same profile at `/users/{username}`, `/@{username}` and `/{username}`,
// and preloads its config from the API under `/api/pleroma/`.
const pages = urlRows([
  { key: 'api', main: '{scheme}://{host}/api/pleroma{/tail*}' },
  { key: 'profile', main: '{scheme}://{host}/users/{username}{/tail*}' },
  { key: 'profile', main: '{scheme}://{host}/@{username}' },
  { key: 'profile', main: '{scheme}://{host}/{username}' },
])

export const pleroma = definePageUrls(pages, { lenient: { textCase: true, trailingSlash: true } })
