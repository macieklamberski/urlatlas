import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// The session cookie is scoped to the install root, which a page is read under.
// A page is named alone in the query, by a WikiName, as `?PagePrincipale`.
const wikiNameRegex = /^\p{Lu}[\p{L}\d_]*$/u

const pages = urlRows([
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}{/tail*}?{page}',
    aliases: ['{scheme}://{host}{/base*}{/tail*}?wiki={page}'],
    checks: { page: wikiNameRegex },
  },
  { key: 'site', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const yeswiki = definePageUrls(pages)
