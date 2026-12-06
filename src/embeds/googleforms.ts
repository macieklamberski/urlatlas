import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// A form frames only with `embedded=true`: without it the form answers `frame-ancestors 'none'`.
// The account prefix `/u/{account}/` and the Workspace prefix `/a/{workspace}/` only pick the
// sign-in and serve the same form.
const embeds = embedRows([
  {
    key: 'form',
    main: 'https://docs.google.com/forms/d/e/{id}/viewform?embedded=true',
    aliases: [
      'https://docs.google.com/forms/u/{account}/d/e/{id}/viewform',
      'https://docs.google.com/a/{workspace}/forms/d/e/{id}/viewform',
      'https://docs.google.com/a/{workspace}/forms/u/{account}/d/e/{id}/viewform',
    ],
    page: 'https://docs.google.com/forms/d/e/{id}/viewform',
  },
  // A Drive file id answers 301 to the form's published id, which the server assigns.
  {
    key: 'file',
    main: 'https://docs.google.com/forms/d/{id}/viewform?embedded=true',
    aliases: [
      'https://docs.google.com/forms/u/{account}/d/{id}/viewform',
      'https://docs.google.com/a/{workspace}/forms/d/{id}/viewform',
      'https://docs.google.com/a/{workspace}/forms/u/{account}/d/{id}/viewform',
    ],
    page: 'https://docs.google.com/forms/d/{id}/viewform',
  },
  // A short link names a form only through its redirect.
  {
    key: 'share',
    main: 'https://forms.gle/{code}',
    page: 'https://forms.gle/{code}',
  },
])

// A form keeps no parameter and no fragment its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
}

export const googleforms = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
