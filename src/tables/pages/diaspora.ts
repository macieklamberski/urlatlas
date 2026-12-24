import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// A profile sits under the pod's root. `/u/` reads the whole segment, which may hold a dot, and
// `/public/` and `/people/` drop a format suffix, as the feed `/public/alice.atom`. A `/people/`
// page names the profile by guid.
const pages = urlRows([
  { key: 'user', main: '{scheme}://{host}/u/{username}{/tail*}' },
  {
    key: 'public',
    main: '{scheme}://{host}/public/{username}{/tail*}',
    aliases: ['{scheme}://{host}/public/{username}.{format}{/tail*}'],
  },
  {
    key: 'people',
    main: '{scheme}://{host}/people/{username}{/tail*}',
    aliases: ['{scheme}://{host}/people/{username}.{format}{/tail*}'],
  },
])

export const diaspora = definePageUrls(pages, { lenient: { textCase: true } })
