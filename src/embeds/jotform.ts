import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

// The page hosts only, since `files.jotform.com` and other subdomains serve uploads. Every
// regional and legacy host serves the same form ids.
const embedHosts = {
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
const embeds = urlRows([
  {
    key: 'form',
    main: 'https://form.jotform.com/{id}{?query*}',
    aliases: [
      '{scheme}://{host}/{id}{?query*}',
      '{scheme}://{host}/form/{id}{?query*}',
      '{scheme}://{host}/jsform/{id}{?query*}',
    ],
  },
])

// The form reads any query pair as a prefilled answer, so a form keeps every pair.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const jotform = defineTable(embeds, embedOptions)
