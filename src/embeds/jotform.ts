import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// The page hosts only, since `files.jotform.com` and other subdomains serve uploads. Every
// regional and legacy host serves the same form ids.
const playerHosts = {
  exact: [
    // The form host on jotform.com, .co, .me, .us, jotformeu.com, jotformpro.com, jotformz.com.
    /^form\.jotform[a-z]*\.[a-z]+$/,
    'italian.jotform.com',
    'oembed.jotform.com',
    'pci.jotform.com',
    'www.jotform.com',
  ],
}

// A form id is digits, which tells a form from the `form` and `jsform` route words.
const checks = { id: digitsRegex }

// The form serves at the bare id and at `/form/{id}`, and the inline loader `/jsform/{id}`
// writes it in place.
const embeds = pageRows([
  {
    key: 'form',
    main: 'https://form.jotform.com/{id}',
    aliases: [
      '{scheme}://{host}/{id}',
      '{scheme}://{host}/form/{id}',
      '{scheme}://{host}/jsform/{id}',
    ],
  },
])

// The form reads any query pair as a prefilled answer, so a form keeps every pair.
const embedOptions = {
  hosts: playerHosts,
  checks,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const jotform = /* @__PURE__ */ defineTable(embeds, embedOptions)
