import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The apex answers 301 to www.
const embedHosts = { exact: ['gofundme.com', 'www.gofundme.com'] }

// The share dialog writes `/f/{slug}/widget/{size}` with large, medium or small, and every size
// frames the same campaign, as any other word there does. The campaign page names the campaign
// too, as does any page under it, such as `/donate`. The widget answers 301 from a trailing
// slash, and 404 to a route word in another case. The campaign's page is the widget's path
// without its widget segments.
const embeds = embedRows([
  {
    key: 'campaign',
    main: 'https://www.gofundme.com/f/{slug}/widget/large',
    aliases: ['{scheme}://{host}/f/{slug}/widget/{size}', '{scheme}://{host}/f/{slug}{/tail*}'],
    page: { main: 'https://www.gofundme.com/f/{slug}' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { ampersandEntity: true, trailingSlash: true },
}

export const gofundme = defineEmbedUrls(embeds, embedOptions)
