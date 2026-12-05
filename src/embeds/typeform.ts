import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// Every account host serves its forms, as `form.typeform.com` does. The apex redirects to www,
// which serves no form.
const hosts = { tenant: ['typeform.com'] }

// The share panel and the oEmbed answer frame a form on `form.typeform.com/to/{id}`, and an
// account's own host serves the same form. The server matches `to` in lowercase only and answers
// the same with a trailing slash.
const embeds = pageRows([
  {
    key: 'form',
    main: 'https://form.typeform.com/to/{formId}',
    aliases: ['{scheme}://{host}/to/{formId}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { trailingSlash: true },
}

export const typeform = /* @__PURE__ */ defineTable(embeds, embedOptions)
