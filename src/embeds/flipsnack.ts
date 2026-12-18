import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The widget routes serve on the widget host and on the host of the retired Flash frame, and
// widget v2 on `player.`.
const widgetHosts = { exact: ['cdn.flipsnack.com', 'files.flipsnack.com', 'player.flipsnack.com'] }

// Widget v2 plays every item by its hash. The widget answers the same shell for any hash and
// reads it in the browser. The older widgets and the retired Flash frame name the same item in
// `hash`. The embed's `hash` is the base64 of the account id and the item hash, which no
// template can decode, so the embed is its own main URL.
const embeds = embedRows([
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

const embedOptions = {
  hosts: widgetHosts,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true },
}

export const flipsnack = defineEmbedUrls(embeds, embedOptions)
