import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The SaaS hosts serve every partner's player, and `cdnsecakmi` answers 302 to the same frame as
// `cdnapisec`. The Canadian API host `api.ca.kaltura.com` serves its own partners only, so its
// rows keep it. A partner id does not say its host, so a build writes `cdnapisec` unless it selects
// the `ca` variant.
const embedHosts = {
  exact: ['kaltura.com', 'cdnapi.kaltura.com', 'cdnapisec.kaltura.com', 'cdnsecakmi.kaltura.com'],
}

// The player path names the partner and the player config. `iframeembed=true` makes the route a
// player: without it the route answers the auto-embed script, which names the same entry. The
// session token `flashvars[ks]` an access-controlled entry plays with, and the widget `wid`,
// `widget_id` or `config[provider]` its access control is tied to, are kept, and so are the clip's
// start and end: `flashvars[mediaProxy.mediaPlayFrom]` and `…PlayTo` on the embedIframeJs player,
// `kalturaSeekFrom` and `kalturaClipTo` on the playkit player. A bracketed name takes rows of its
// own, since it cannot go in a query list.
const iframePath =
  'p/{partner}/sp/{subpartner}/embedIframeJs/uiconf_id/{uiconf}/partner_id/{partnerId}'
const playkitPath = 'p/{partner}/embedPlaykitJs/uiconf_id/{uiconf}'
const entryQuery = '?iframeembed=true&entry_id={entryId}'
const keptQuery = '{&wid,widget_id,kalturaSeekFrom,kalturaClipTo}'
const tokenQuery = `${entryQuery}&flashvars%5Bks%5D={ks}${keptQuery}`
const providerQuery = `${entryQuery}&config%5Bprovider%5D={provider}${keptQuery}`
const playerQuery = `${entryQuery}${keptQuery}`
const playFromQuery = '&flashvars%5BmediaProxy.mediaPlayFrom%5D={playFrom}'
const playToQuery = '&flashvars%5BmediaProxy.mediaPlayTo%5D={playTo}'
const clipQuery = `${entryQuery}${playFromQuery}${playToQuery}${keptQuery}`
const clipStartQuery = `${entryQuery}${playFromQuery}${keptQuery}`
const clipEndQuery = `${entryQuery}${playToQuery}${keptQuery}`
const scriptQuery = `?entry_id={entryId}${keptQuery}`

const embeds = embedRows([
  {
    key: 'entry',
    variant: 'saas',
    main: `https://cdnapisec.kaltura.com/${iframePath}${tokenQuery}`,
    aliases: [`{scheme}://{host}/${iframePath}${tokenQuery}`],
  },
  {
    key: 'entry',
    variant: 'saas',
    main: `https://cdnapisec.kaltura.com/${iframePath}${clipQuery}`,
    aliases: [`{scheme}://{host}/${iframePath}${clipQuery}`],
  },
  {
    key: 'entry',
    variant: 'saas',
    main: `https://cdnapisec.kaltura.com/${iframePath}${clipStartQuery}`,
    aliases: [`{scheme}://{host}/${iframePath}${clipStartQuery}`],
  },
  {
    key: 'entry',
    variant: 'saas',
    main: `https://cdnapisec.kaltura.com/${iframePath}${clipEndQuery}`,
    aliases: [`{scheme}://{host}/${iframePath}${clipEndQuery}`],
  },
  {
    key: 'entry',
    variant: 'saas',
    main: `https://cdnapisec.kaltura.com/${iframePath}${playerQuery}`,
    aliases: [`{scheme}://{host}/${iframePath}${scriptQuery}`],
  },
  {
    key: 'entry',
    variant: 'ca',
    main: `https://api.ca.kaltura.com/${iframePath}${tokenQuery}`,
  },
  {
    key: 'entry',
    variant: 'ca',
    main: `https://api.ca.kaltura.com/${iframePath}${clipQuery}`,
  },
  {
    key: 'entry',
    variant: 'ca',
    main: `https://api.ca.kaltura.com/${iframePath}${clipStartQuery}`,
  },
  {
    key: 'entry',
    variant: 'ca',
    main: `https://api.ca.kaltura.com/${iframePath}${clipEndQuery}`,
  },
  {
    key: 'entry',
    variant: 'ca',
    main: `https://api.ca.kaltura.com/${iframePath}${playerQuery}`,
    aliases: [`{scheme}://api.ca.kaltura.com/${iframePath}${scriptQuery}`],
  },
  {
    key: 'entry',
    variant: 'saas',
    main: `https://cdnapisec.kaltura.com/${playkitPath}${tokenQuery}`,
    aliases: [`{scheme}://{host}/${playkitPath}${tokenQuery}`],
  },
  {
    key: 'entry',
    variant: 'saas',
    main: `https://cdnapisec.kaltura.com/${playkitPath}${providerQuery}`,
    aliases: [`{scheme}://{host}/${playkitPath}${providerQuery}`],
  },
  {
    key: 'entry',
    variant: 'saas',
    main: `https://cdnapisec.kaltura.com/${playkitPath}${playerQuery}`,
    aliases: [`{scheme}://{host}/${playkitPath}${scriptQuery}`],
  },
  {
    key: 'entry',
    variant: 'ca',
    main: `https://api.ca.kaltura.com/${playkitPath}${tokenQuery}`,
  },
  {
    key: 'entry',
    variant: 'ca',
    main: `https://api.ca.kaltura.com/${playkitPath}${playerQuery}`,
    aliases: [`{scheme}://api.ca.kaltura.com/${playkitPath}${scriptQuery}`],
  },
  // The Flash player's kwidget path names the partner, the player config and the entry. Its
  // subpartner is the partner followed by `00`, so the frame it rewrites to is built from the
  // partner alone.
  {
    key: 'entry',
    main: 'https://cdnapisec.kaltura.com/p/{partner}/sp/{partner}00/embedIframeJs/uiconf_id/{uiconf}/partner_id/{partner}?iframeembed=true&entry_id={entryId}',
    aliases: [
      '{scheme}://{host}/index.php/kwidget/wid/_{partner}/uiconf_id/{uiconf}/entry_id/{entryId}',
      '{scheme}://{host}/index.php/kwidget/cache_st/{cacheSt}/wid/_{partner}/uiconf_id/{uiconf}/entry_id/{entryId}',
    ],
  },
])

const embedOptions = {
  hosts: embedHosts,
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

export const kaltura = defineEmbedUrls(embeds, embedOptions)
