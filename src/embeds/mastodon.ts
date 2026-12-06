import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { wordDotOrHyphenRegex } from '../utils/urls.js'

// A status ID is a number of six or more digits. The floor is the whole guard, since an instance
// runs on any host: looser, it reads any site's `/@{author}/{n}` post, as brunch.co.kr's. A full
// handle, `/@{user}@{instance}/{id}`, answers 404 to the embed.
const statusIdRegex = /^\d{6,}$/

const checks = { user: wordDotOrHyphenRegex, id: statusIdRegex }

// The embed is `/@{user}/{id}/embed` on the instance that hosts the status. The ActivityPub
// spelling, `/users/{user}/statuses/{id}`, plays the same status, and the status page, which
// refuses framing, names it. The embed answers the same page from a trailing slash and 404 to its
// route word in capitals.
const embeds = embedRows([
  {
    key: 'status',
    main: '{scheme}://{host}/@{user}/{id}/embed',
    aliases: [
      '{scheme}://{host}/@{user}/{id}',
      '{scheme}://{host}/users/{user}/statuses/{id}/embed',
      '{scheme}://{host}/users/{user}/statuses/{id}',
    ],
    page: '{scheme}://{host}/@{user}/{id}',
  },
])

// An instance is read on any host. An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const mastodon = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
