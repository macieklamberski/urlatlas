import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// The retired Polldaddy hosts. `secure.` and `static.` serve the loader script, and the poll page
// on the apex and `www.` answers 301 onto `poll.fm/{pollId}`.
const loaderHosts = {
  exact: ['polldaddy.com', 'secure.polldaddy.com', 'static.polldaddy.com'],
}

// A poll id is digits, which keeps the frame's own `/embed` route from reading as a poll.
const checks = { pollId: digitsRegex }

// The poll page names the same poll as its frame, and so does the loader script, which writes the
// poll into the page. A poll the retired hosts named plays on the frame. A survey lives on its
// account's `survey.fm` subdomain, which `crowdsignal.net` answers 302 to, and `survey.js` frames
// its page with `iframe=1`. The survey answers 404 behind a trailing slash.
const embeds = embedRows([
  {
    key: 'poll',
    main: 'https://poll.fm/{pollId}/embed',
    aliases: ['{scheme}://{host}/p/{pollId}.js', '{scheme}://{host}/poll/{pollId}/'],
    page: { main: 'https://poll.fm/{pollId}' },
  },
  {
    key: 'survey',
    main: 'https://{account}.survey.fm/{slug}?iframe=1',
    page: {
      main: 'https://{account}.survey.fm/{slug}',
      aliases: ['https://{account}.crowdsignal.net/{slug}'],
    },
  },
])

const embedOptions = {
  hosts: loaderHosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const crowdsignal = defineEmbedUrls(embeds, embedOptions)
