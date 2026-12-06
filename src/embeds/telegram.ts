import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex, wordRegex } from '../utils/urls.js'

// `telegram.me` and `telegram.dog` serve the same post widget as `t.me`.
const embedHosts = { exact: ['t.me', 'telegram.me', 'telegram.dog'] }

// A channel name is word characters and a message id digits.
const checks = { channel: wordRegex, messageId: digitsRegex }

// Without `embed=1` the post's URL serves the open-in-Telegram page, which refuses framing.
const embeds = embedRows([
  {
    key: 'post',
    main: 'https://t.me/{channel}/{messageId}?embed=1',
    aliases: [
      '{scheme}://{host}/{channel}/{messageId}?embed=1',
      '{scheme}://{host}/{channel}/{messageId}',
    ],
    page: 'https://t.me/{channel}/{messageId}',
  },
])

// A post keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { trailingSlash: true },
}

export const telegram = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
