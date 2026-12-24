import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// MPEmbed plays a Matterport model under its own overlay, and answers its password page for an id
// Matterport does not serve.
const embedHosts = { exact: ['my.matterport.com', 'mpembed.com'] }

// Matterport's oEmbed writes the showcase `/show/?m={id}`. The start pose a shared location link
// writes places the camera, and `lang` sets the showcase's language. `/SHOW/` answers the
// account app, which refuses framing, so the route keeps its case.
const embeds = embedRows([
  {
    key: 'model',
    main: 'https://my.matterport.com/show/?m={id}{&start,sm,sp,sq,sr,ss,sf,sz,lang}',
    aliases: ['{scheme}://{host}/show/?m={id}{&start,sm,sp,sq,sr,ss,sf,sz,lang}'],
    page: { main: 'https://my.matterport.com/show/?m={id}' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const matterport = defineEmbedUrls(embeds, embedOptions)
