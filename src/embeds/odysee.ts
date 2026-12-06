import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { hexRegex } from '../utils/urls.js'

// The former lbry.tv and open.lbry.com hosts answer 301 to odysee.com with the path kept.
const playerHosts = { exact: ['odysee.com', 'lbry.tv', 'open.lbry.com'] }

// A claim is a name with an optional `:` and hex claim ID, and a channel's claim starts with `@`.
// The legacy spelling names a claim that is no channel and its ID as two segments.
const checks = {
  channel: /^@[^/:]+(?::[\da-f]+)?$/i,
  claim: /^[^/:]+(?::[\da-f]+)?$/i,
  name: /^[^/:@][^/:]*$/,
  claimId: hexRegex,
}

// The player plays a claim, a claim inside its channel, or a channel. The legacy
// `{name}/{claimId}` plays the claim the page path spells `{name}:{claimId}`. A page's `og:video`
// encodes the slash between a channel and its claim, as `%40{channel}%2F{claim}`. Every spelling
// reads on each listed host, and a URL a row's checks refuse falls through to the next row.
const embeds = urlRows([
  {
    key: 'video',
    main: 'https://odysee.com/$/embed/{channel}/{claim}',
    aliases: [
      '{scheme}://{host}/$/embed/{channel}/{claim}',
      '{scheme}://{host}/$/embed/{channel}%2F{claim}',
    ],
  },
  {
    key: 'video',
    main: 'https://odysee.com/$/embed/{name}:{claimId}',
    aliases: [
      '{scheme}://{host}/$/embed/{name}:{claimId}',
      '{scheme}://{host}/$/embed/{name}/{claimId}',
    ],
  },
  {
    key: 'video',
    main: 'https://odysee.com/$/embed/{claim}',
    aliases: ['{scheme}://{host}/$/embed/{claim}'],
  },
])

// A player keeps no parameter, as the referral code `r` a share link carries.
const embedOptions = {
  hosts: playerHosts,
  checks,
  isFallThrough: true,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const odysee = /* @__PURE__ */ defineTable(embeds, embedOptions)
