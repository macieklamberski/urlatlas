import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The form's own route, `/embed/`, names no campaign.
const slugRegex = /^(?!embed$)[^/]+$/i

const checks = { slug: slugRegex }

// The campaign page names the same campaign as its form. `amount` prefills the donation,
// `default_interval` picks a one-time or a recurring gift and `language` the form's language. www
// answers 301 onto the apex.
const embeds = embedRows([
  {
    key: 'form',
    main: 'https://donorbox.org/embed/{slug}{?amount,default_interval,language}',
    aliases: ['https://donorbox.org/{slug}{?amount,default_interval,language}'],
    page: 'https://donorbox.org/{slug}',
  },
])

// A form keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const donorbox = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
