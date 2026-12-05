import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// A project's card and its pitch video are each a widget page of their own.
const embeds = urlRows([
  {
    key: 'card',
    main: 'https://www.kickstarter.com/projects/{creator}/{project}/widget/card.html',
  },
  {
    key: 'video',
    main: 'https://www.kickstarter.com/projects/{creator}/{project}/widget/video.html',
  },
])

// A widget keeps no parameter, as the `v=2` a copied snippet carries.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, slashRun: true, trailingSlash: true },
}

export const kickstarter = /* @__PURE__ */ defineTable(embeds, embedOptions)
