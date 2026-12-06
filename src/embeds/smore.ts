import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { alphanumericRegex } from '../utils/urls.js'

// A newsletter key is letters and digits, which ends it at the hyphen in front of its slug.
const checks = { key: alphanumericRegex }

// The embed dialog frames a newsletter on `/n/{key}?embedded`, and the slug behind the key changes
// nothing. `secure.smore.com` answers 302 onto `app.smore.com`, and the retired `www.smore.com`
// answers 301 onto `secure.smore.com` with the path kept. A trailing slash answers 308.
const embeds = embedRows([
  {
    key: 'newsletter',
    main: 'https://app.smore.com/n/{key}?embedded',
    aliases: [
      'https://app.smore.com/n/{key}-{slug}',
      'https://secure.smore.com/n/{key}-{slug}',
      'https://secure.smore.com/n/{key}',
      'https://secure.smore.com/{key}-{slug}',
      'https://secure.smore.com/{key}',
      'https://www.smore.com/{key}-{slug}',
      'https://www.smore.com/{key}',
    ],
    page: 'https://app.smore.com/n/{key}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const smore = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
