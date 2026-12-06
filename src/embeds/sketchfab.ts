import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { alphanumericRegex } from '../utils/urls.js'

// A model uid is 32 hex characters, or 26 letters and digits of both cases on older models. Its
// letters and digits tell it from the slug in front of it on the page `/3d-models/{slug}-{id}`.
const checks = { id: alphanumericRegex }

// The viewer is `/models/{id}/embed`, which the retired `/embed/{id}` answers 301 onto. The model's
// page, its retired `/show/{id}` and its slugged page name the same model. The viewer answers 301
// from www, from a trailing slash and from its route words in capitals. `annotation` names the
// annotation the viewer opens on when it starts.
const embeds = embedRows([
  {
    key: 'model',
    main: 'https://sketchfab.com/models/{id}/embed{?annotation}',
    aliases: [
      'https://sketchfab.com/embed/{id}',
      'https://sketchfab.com/show/{id}',
      'https://sketchfab.com/3d-models/{slug}-{id}',
    ],
    page: 'https://sketchfab.com/models/{id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const sketchfab = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
