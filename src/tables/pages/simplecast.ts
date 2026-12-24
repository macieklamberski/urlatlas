import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['simplecast.com', 'simplecast.fm'] }

// The feed hosts serve every show by path, so their labels name no show. A show page links no
// feed, and its token comes only from Simplecast's API.
const pages = urlRows([
  { key: 'feedHost', main: '{scheme}://feeds.simplecast.com{/tail*}' },
  { key: 'feedHost', main: '{scheme}://rss.simplecast.com{/tail*}' },
  {
    key: 'show',
    main: '{scheme}://{show}.simplecast.com{/tail*}',
    // The retired host answers 301 to the show's site, label kept, for a show that lived there.
    aliases: ['{scheme}://{show}.simplecast.fm{/tail*}'],
  },
])

export const simplecast = definePageUrls(pages)
