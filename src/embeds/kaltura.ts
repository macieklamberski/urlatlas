import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The SaaS hosts serve every partner's player, and `cdnsecakmi` answers 302 to the same frame as
// `cdnapisec`. The Canadian API host `api.ca.kaltura.com` serves its own partners only, so its
// rows keep it.
const playerHosts = {
  exact: ['kaltura.com', 'cdnapi.kaltura.com', 'cdnapisec.kaltura.com', 'cdnsecakmi.kaltura.com'],
}

// The player path names the partner and the player config. `iframeembed=true` makes the route a
// player: without it the route answers the auto-embed script, which names the same entry. The
// session token `flashvars[ks]` an access-controlled entry plays with, and the widget `wid`,
// `widget_id` or `config[provider]` its access control is tied to, are kept, and so are the
// playkit player's clip start and end. `flashvars[ks]` and `config[provider]` take rows of their
// own, since a bracketed name cannot go in a query list.
const iframePath =
  'p/{partner}/sp/{subpartner}/embedIframeJs/uiconf_id/{uiconf}/partner_id/{partnerId}'
const playkitPath = 'p/{partner}/embedPlaykitJs/uiconf_id/{uiconf}'
const entryQuery = '?iframeembed=true&entry_id={entryId}'
const keptQuery = '{&wid,widget_id,kalturaSeekFrom,kalturaClipTo}'
const tokenQuery = `${entryQuery}&flashvars%5Bks%5D={ks}${keptQuery}`
const providerQuery = `${entryQuery}&config%5Bprovider%5D={provider}${keptQuery}`
const playerQuery = `${entryQuery}${keptQuery}`
const scriptQuery = `?entry_id={entryId}${keptQuery}`

const embeds = pageRows([
  {
    key: 'entry',
    main: `https://cdnapisec.kaltura.com/${iframePath}${tokenQuery}`,
    aliases: [`{scheme}://{host}/${iframePath}${tokenQuery}`],
  },
  {
    key: 'entry',
    main: `https://cdnapisec.kaltura.com/${iframePath}${playerQuery}`,
    aliases: [`{scheme}://{host}/${iframePath}${scriptQuery}`],
  },
  {
    key: 'entry',
    main: `https://api.ca.kaltura.com/${iframePath}${tokenQuery}`,
  },
  {
    key: 'entry',
    main: `https://api.ca.kaltura.com/${iframePath}${playerQuery}`,
    aliases: [`{scheme}://api.ca.kaltura.com/${iframePath}${scriptQuery}`],
  },
  {
    key: 'entry',
    main: `https://cdnapisec.kaltura.com/${playkitPath}${tokenQuery}`,
    aliases: [`{scheme}://{host}/${playkitPath}${tokenQuery}`],
  },
  {
    key: 'entry',
    main: `https://cdnapisec.kaltura.com/${playkitPath}${providerQuery}`,
    aliases: [`{scheme}://{host}/${playkitPath}${providerQuery}`],
  },
  {
    key: 'entry',
    main: `https://cdnapisec.kaltura.com/${playkitPath}${playerQuery}`,
    aliases: [`{scheme}://{host}/${playkitPath}${scriptQuery}`],
  },
  {
    key: 'entry',
    main: `https://api.ca.kaltura.com/${playkitPath}${tokenQuery}`,
  },
  {
    key: 'entry',
    main: `https://api.ca.kaltura.com/${playkitPath}${playerQuery}`,
    aliases: [`{scheme}://api.ca.kaltura.com/${playkitPath}${scriptQuery}`],
  },
])

// A player keeps no parameter or fragment its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: {
    textCase: true,
    trailingSlash: true,
    ampersandEntity: true,
    hostWww: true,
    slashRun: true,
  },
}

export const kaltura = /* @__PURE__ */ defineTable(embeds, embedOptions)
