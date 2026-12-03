import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { hexRegex } from '../utils/urls.js'

const hosts = { exact: ['odysee.com', 'www.odysee.com'] }

// A colon ends a channel name, so `@alice:5:6` is no channel `alice:5`.
const nameRegex = /^[^/:]+$/
// A claim ID is hex, whole or cut to its first characters.
const checks = { name: nameRegex, claimId: hexRegex }

const feeds = feedRows([
  {
    key: 'videos',
    main: 'https://odysee.com/$/rss/@{name}:{claimId}',
    aliases: [
      // The same feed with the claim ID as its own path segment.
      'https://odysee.com/$/rss/@{name}/{claimId}',
    ],
  },
])

const pages = pageRows([
  { key: 'channel', main: 'https://odysee.com/@{name}:{claimId}{/tail*}' },
  { key: 'channel', main: 'https://odysee.com/@{name}{/tail*}' },
])

// The former lbry.tv and open.lbry.com hosts answer 301 to odysee.com with the path kept.
const playerHosts = { exact: ['odysee.com', 'lbry.tv', 'open.lbry.com'] }

// A claim is a name with an optional `:` and hex claim ID, and a channel's claim starts with `@`.
// The legacy spelling names a claim that is no channel and its ID as two segments.
const embedChecks = {
  channel: /^@[^/:]+(?::[\da-f]+)?$/i,
  claim: /^[^/:]+(?::[\da-f]+)?$/i,
  name: /^[^/:@][^/:]*$/,
  claimId: hexRegex,
}

// The player plays a claim, a claim inside its channel, or a channel. The legacy
// `{name}/{claimId}` plays the claim the page path spells `{name}:{claimId}`.
const embeds = pageRows([
  { key: 'video', main: 'https://odysee.com/$/embed/{channel}/{claim}' },
  {
    key: 'video',
    main: 'https://odysee.com/$/embed/{name}:{claimId}',
    aliases: ['{scheme}://{host}/$/embed/{name}/{claimId}'],
  },
  { key: 'video', main: 'https://odysee.com/$/embed/{claim}' },
])

// A player keeps no parameter, as the referral code `r` a share link carries.
const embedOptions = {
  hosts: playerHosts,
  checks: embedChecks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const odysee = definePlatform({
  hosts,
  feeds: defineFeedUrls('odysee', feeds, { checks }),
  pages: definePageUrls(pages, { checks }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
})
