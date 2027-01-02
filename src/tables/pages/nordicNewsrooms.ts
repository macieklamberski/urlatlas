import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// STT Info, NTB Kommunikasjon, Via Ritzau and Via TT run one program.
export const hosts = {
  exact: ['www.sttinfo.fi', 'kommunikasjon.ntb.no', 'via.ritzau.dk', 'via.tt.se'],
}

const checks = {
  publisherId: digitsRegex,
  section: /^(?:tiedote|pressemelding|pressemeddelelse|pressmeddelande)$/,
}

// Each site has its own word for a newsroom and for a release. No page lists the announcements
// alone, so their feed reads as the home page.
const pages = urlRows([
  {
    key: 'newsroom',
    main: '{scheme}://www.sttinfo.fi/uutishuone/{publisherId}',
    aliases: [
      '{scheme}://www.sttinfo.fi/uutishuone/{publisherId}{/tail*}',
      '{scheme}://www.sttinfo.fi/pressroom/latest?publisherId={publisherId}',
      '{scheme}://www.sttinfo.fi/pressroom/{publisherId}{/tail*}',
      '{scheme}://www.sttinfo.fi/rss/releases/latest?publisherId={publisherId}',
    ],
  },
  {
    key: 'newsroom',
    main: '{scheme}://kommunikasjon.ntb.no/presserom/{publisherId}',
    aliases: [
      '{scheme}://kommunikasjon.ntb.no/presserom/{publisherId}{/tail*}',
      '{scheme}://kommunikasjon.ntb.no/pressroom/latest?publisherId={publisherId}',
      '{scheme}://kommunikasjon.ntb.no/pressroom/{publisherId}{/tail*}',
      '{scheme}://kommunikasjon.ntb.no/rss/releases/latest?publisherId={publisherId}',
    ],
  },
  {
    key: 'newsroom',
    main: '{scheme}://via.ritzau.dk/nyhedsrum/{publisherId}',
    aliases: [
      '{scheme}://via.ritzau.dk/nyhedsrum/{publisherId}{/tail*}',
      '{scheme}://via.ritzau.dk/pressroom/latest?publisherId={publisherId}',
      '{scheme}://via.ritzau.dk/pressroom/{publisherId}{/tail*}',
      '{scheme}://via.ritzau.dk/rss/releases/latest?publisherId={publisherId}',
    ],
  },
  {
    key: 'newsroom',
    main: '{scheme}://via.tt.se/pressrum/{publisherId}',
    aliases: [
      '{scheme}://via.tt.se/pressrum/{publisherId}{/tail*}',
      '{scheme}://via.tt.se/pressroom/latest?publisherId={publisherId}',
      '{scheme}://via.tt.se/pressroom/{publisherId}{/tail*}',
      '{scheme}://via.tt.se/rss/releases/latest?publisherId={publisherId}',
    ],
  },
  {
    key: 'release',
    main: '{scheme}://{host}/{section}/{releaseId}/{slug}?publisherId={publisherId}{&lang}',
  },
  {
    key: 'home',
    main: '{scheme}://{host}/',
    aliases: [
      '{scheme}://{host}/rss/releases/latest',
      '{scheme}://{host}/rss/announcements/latest',
    ],
  },
])

export const nordicNewsrooms = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})
