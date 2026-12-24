import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// The bulletin template's icon folder, as `bip_v4`, or `bip` when branded.
const templateRegex = /^bip(?:_v\d+)?$/i

const checks = { pageId: digitsRegex, template: templateRegex }

// A page sits at the site's root under a numeric id, and its feed under `/rss`. Every page of the
// public information bulletin template links the list of its page feeds, and loads its icons from
// `/cms/public/image/default/bip_v{n}/`, or `/clients/cms_{client}/image/default/bip/` when
// branded.
const pages = urlRows([
  { key: 'rss-list', main: '{scheme}://{host}/{pageId}/lista-kanalow-rss.html' },
  {
    key: 'page',
    main: '{scheme}://{host}/{pageId}/{slug}.html',
    aliases: ['{scheme}://{host}/rss/{pageId}/{slug}.html'],
  },
  { key: 'template', main: '{scheme}://{host}/cms/public/image/default/{template}{/tail*}' },
  {
    key: 'template',
    main: '{scheme}://{host}/clients/cms_{client}/image/default/{template}{/tail*}',
  },
])

export const skycms = definePageUrls(pages, { checks, lenient: { textCase: true } })
