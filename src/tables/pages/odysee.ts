import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { hexRegex } from '../../utils/urls.js'

// The former lbry.tv and open.lbry.com hosts answer 301 to odysee.com with the path kept.
export const hosts = { exact: ['odysee.com', 'www.odysee.com', 'lbry.tv', 'open.lbry.com'] }

// A colon ends a channel name, so `@alice:5:6` is no channel `alice:5`.
const nameRegex = /^[^/:]+$/
// A claim ID is hex, whole or cut to its first characters.
export const checks = { name: nameRegex, claimId: hexRegex }

const pages = urlRows([
  {
    key: 'channel',
    main: '{scheme}://odysee.com/@{name}:{claimId}{/tail*}',
    aliases: ['{scheme}://{host}/@{name}:{claimId}{/tail*}'],
  },
  {
    key: 'channel',
    main: '{scheme}://odysee.com/@{name}{/tail*}',
    aliases: ['{scheme}://{host}/@{name}{/tail*}'],
  },
])

export const odysee = definePageUrls(pages, { hosts, checks })
