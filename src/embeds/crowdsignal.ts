import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// The retired Polldaddy hosts. `secure.` and `static.` serve the loader script, and the poll page
// on the apex and `www.` answers 301 onto `poll.fm/{pollId}`.
const loaderHosts = {
  exact: ['polldaddy.com', 'secure.polldaddy.com', 'static.polldaddy.com'],
}

// A poll id is digits, which keeps the frame's own `/embed` route from reading as a poll.
const checks = { pollId: digitsRegex }

// The poll page names the same poll as its frame, and so does the loader script, which writes the
// poll into the page. A poll the retired hosts named plays on the frame.
const embeds = embedRows([
  {
    key: 'poll',
    main: 'https://poll.fm/{pollId}/embed',
    aliases: ['{scheme}://{host}/p/{pollId}.js', '{scheme}://{host}/poll/{pollId}/'],
    page: 'https://poll.fm/{pollId}',
  },
])

// A poll keeps no parameter its rows do not name.
const embedOptions = {
  hosts: loaderHosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const crowdsignal = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
