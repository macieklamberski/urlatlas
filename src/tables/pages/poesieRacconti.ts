import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['www.poesieracconti.it', 'poesieracconti.it'] }

// A feed is named in lowercase and the page opens only in the author's own case, so a feed gives no
// page.
const pages = urlRows([
  {
    key: 'author',
    main: '{scheme}://www.poesieracconti.it/community/utenti/{author}',
    aliases: ['{scheme}://www.poesieracconti.it/community/utenti/{author}{/tail*}'],
  },
])

export const poesieRacconti = definePageUrls(pages)
