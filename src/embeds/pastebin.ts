import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

// A paste id holds no dot, so a file at the top of the site, as `robots.txt` or a bare
// `embed_iframe.php`, names no paste.
const checks = { id: dotlessRegex }

// The frame answers 404 for its route word in capitals and from a trailing slash, and 301 from
// `www`. The script route writes the same paste inline. The `.php?i={id}` spellings are retired and
// answer 404 for every id, while the same ids play on the path form. The paste's page, its raw
// text, its download and print routes and its page of embed codes name the same paste.
const embeds = embedRows([
  {
    key: 'paste',
    main: 'https://pastebin.com/embed_iframe/{id}',
    aliases: [
      'https://pastebin.com/embed_js/{id}',
      'https://pastebin.com/embed_iframe.php?i={id}',
      'https://pastebin.com/embed_js.php?i={id}',
      'https://pastebin.com/embed/{id}',
      'https://pastebin.com/raw/{id}',
      'https://pastebin.com/dl/{id}',
      'https://pastebin.com/print/{id}',
    ],
    page: 'https://pastebin.com/{id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true },
}

export const pastebin = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
