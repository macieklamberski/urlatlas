import { isHostname } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// The domain of a remote channel is the host its feed is fetched from.
const checks = { domain: isHostname }

// A remote channel is written in the fediverse form, `@{name}@{domain}`, or without the leading
// `@`, and has its feed on its own instance only, so its domain is the host of the feed.
const pages = urlRows([
  { key: 'remote-channel', main: '{scheme}://{host}/channels/@{name}@{domain}{/tail*}' },
  { key: 'remote-channel', main: '{scheme}://{host}/channels/{name}@{domain}{/tail*}' },
  { key: 'channel', main: '{scheme}://{host}/channels/{channel}{/tail*}' },
])

export const funkwhale = definePageUrls(pages, { checks, lenient: { textCase: true } })
