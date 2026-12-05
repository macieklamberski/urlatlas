import { isLocale } from 'trousse'
import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A map page is `/{lang}/map/{slug}_{id}` on any instance, and the shape is the whole guard: the
// id is digits and the interface language a locale.
const checks = { lang: isLocale, id: digitsRegex }

// The map page is its own player, and its slug answers 301 onto the map's current one. The
// player keeps the layers shown, the feature opened and the view in the fragment.
const embeds = urlRows([
  {
    key: 'map',
    main: '{scheme}://{host}/{lang}/map/{slug}_{id}{?datalayers,feature}{#view}',
  },
  {
    key: 'map',
    main: '{scheme}://{host}/{lang}/map/{slug}_{id}{?datalayers,feature}',
  },
])

// A map is read on any host. A map keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
}

export const umap = /* @__PURE__ */ defineTable(embeds, embedOptions)
