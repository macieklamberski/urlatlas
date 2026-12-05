import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The widget routes serve on the widget host and on the host of the retired Flash frame.
const widgetHosts = { exact: ['cdn.flipsnack.com', 'files.flipsnack.com'] }

// Widget v2 plays every item by its hash. The widget answers the same shell for any hash and
// reads it in the browser. The older widgets and the retired Flash frame name the same item in
// `hash`. The player's `hash` is the base64 of the account id and the item hash, which no
// template can decode, so the player is its own main URL.
const embeds = pageRows([
  {
    key: 'flipbook',
    main: 'https://cdn.flipsnack.com/widget/v2/widget.html?hash={hash}',
    aliases: [
      '{scheme}://{host}/widget/v2/widget.html?hash={hash}',
      '{scheme}://{host}/widget/v2/flipsnackwidget.html?hash={hash}',
      '{scheme}://{host}/widget/flipsnackwidget.html?hash={hash}',
      '{scheme}://{host}/iframe/embed.html?hash={hash}',
    ],
  },
  {
    key: 'player',
    main: 'https://player.flipsnack.com/?hash={playerHash}',
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: widgetHosts,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true },
}

export const flipsnack = /* @__PURE__ */ defineTable(embeds, embedOptions)
