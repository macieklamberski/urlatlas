import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The bare domain answers 301 onto `www`.
const embedHosts = { exact: ['www.thinglink.com', 'thinglink.com'] }

// The viewer routes share one scene id space, and `card`, `videocard` and `view/scene` answer the
// same page for a scene. The accessibility view redirects to a widget host under the same id, and
// the scene page and the video page name the scene too.
const embeds = pageRows([
  {
    key: 'scene',
    main: 'https://www.thinglink.com/card/{sceneId}',
    aliases: [
      '{scheme}://{host}/card/{sceneId}',
      '{scheme}://{host}/mediacard/{sceneId}',
      '{scheme}://{host}/videocard/{sceneId}',
      '{scheme}://{host}/view/scene/{sceneId}/accessibility',
      '{scheme}://{host}/view/scene/{sceneId}',
      '{scheme}://{host}/scene/{sceneId}',
      '{scheme}://{host}/video/{sceneId}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const thinglink = /* @__PURE__ */ defineTable(embeds, embedOptions)
