import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// A channel and an account each have a short path and a long one. Every other page is the
// instance's.
const pages = urlRows([
  {
    key: 'channel',
    main: '{scheme}://{host}/c/{name}{/tail*}',
    aliases: ['{scheme}://{host}/video-channels/{name}{/tail*}'],
  },
  {
    key: 'account',
    main: '{scheme}://{host}/a/{name}{/tail*}',
    aliases: ['{scheme}://{host}/accounts/{name}{/tail*}'],
  },
  { key: 'instance', main: '{scheme}://{host}{/tail*}' },
])

export const peertube = definePageUrls(pages, { lenient: { textCase: true } })
