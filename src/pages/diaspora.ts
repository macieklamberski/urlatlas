import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

// A profile sits under the pod's root. A username may hold a dot, so `/public/` and `/people/`
// drop only the feed's own suffix, as `/public/alice.atom`. A `/people/` page names the profile by
// guid.
const pages = urlRows([
  { key: 'user', main: '{scheme}://{host}/u/{username}{/tail*}' },
  {
    key: 'public',
    main: '{scheme}://{host}/public/{username}{/tail*}',
    aliases: ['{scheme}://{host}/public/{username}.atom{/tail*}'],
  },
  {
    key: 'people',
    main: '{scheme}://{host}/people/{username}{/tail*}',
    aliases: ['{scheme}://{host}/people/{username}.atom{/tail*}'],
  },
])

export const diaspora = definePageUrls(pages, { lenient: { textCase: true } })
