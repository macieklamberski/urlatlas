import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// `services.` is the older embed host and serves the same forms, and the apex answers 301 onto
// `www.`.
const formHosts = {
  exact: ['www.cognitoforms.com', 'services.cognitoforms.com', 'cognitoforms.com'],
}

// The form page is the frame, and the older `/f/{orgKey}?id={formNumber}` serves the same form on
// both hosts. `entry` prefills the form.
const embeds = pageRows([
  {
    key: 'form',
    main: 'https://www.cognitoforms.com/f/{orgKey}/{formNumber}{?entry}',
    aliases: [
      '{scheme}://{host}/f/{orgKey}/{formNumber}{?entry}',
      '{scheme}://{host}/f/{orgKey}?id={formNumber}{&entry}',
    ],
  },
])

// A form keeps no parameter its rows do not name.
const embedOptions = {
  hosts: formHosts,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const cognitoforms = /* @__PURE__ */ defineTable(embeds, embedOptions)
