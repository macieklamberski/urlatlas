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

// Each site has its own word for a newsroom and for a release. A build that names no host takes the
// last newsroom row, STT Info's. The announcements of the whole site read as the home page.
const pages = urlRows([
  {
    key: 'newsroom',
    main: '{scheme}://{host}/presserom/{publisherId}',
    aliases: [
      '{scheme}://{host}/presserom/{publisherId}{/tail*}',
      '{scheme}://{host}/pressroom/latest?publisherId={publisherId}{&lang}',
      '{scheme}://{host}/pressroom/{publisherId}{/tail*}',
      '{scheme}://{host}/rss/releases/latest?publisherId={publisherId}{&lang}',
      '{scheme}://{host}/rss/announcements/latest?publisherId={publisherId}{&lang}',
    ],
    checks: { host: /^kommunikasjon\.ntb\.no$/ },
  },
  {
    key: 'newsroom',
    main: '{scheme}://{host}/nyhedsrum/{publisherId}',
    aliases: [
      '{scheme}://{host}/nyhedsrum/{publisherId}{/tail*}',
      '{scheme}://{host}/pressroom/latest?publisherId={publisherId}{&lang}',
      '{scheme}://{host}/pressroom/{publisherId}{/tail*}',
      '{scheme}://{host}/rss/releases/latest?publisherId={publisherId}{&lang}',
      '{scheme}://{host}/rss/announcements/latest?publisherId={publisherId}{&lang}',
    ],
    checks: { host: /^via\.ritzau\.dk$/ },
  },
  {
    key: 'newsroom',
    main: '{scheme}://{host}/pressrum/{publisherId}',
    aliases: [
      '{scheme}://{host}/pressrum/{publisherId}{/tail*}',
      '{scheme}://{host}/pressroom/latest?publisherId={publisherId}{&lang}',
      '{scheme}://{host}/pressroom/{publisherId}{/tail*}',
      '{scheme}://{host}/rss/releases/latest?publisherId={publisherId}{&lang}',
      '{scheme}://{host}/rss/announcements/latest?publisherId={publisherId}{&lang}',
    ],
    checks: { host: /^via\.tt\.se$/ },
  },
  {
    key: 'newsroom',
    main: '{scheme}://www.sttinfo.fi/uutishuone/{publisherId}',
    aliases: [
      '{scheme}://www.sttinfo.fi/uutishuone/{publisherId}{/tail*}',
      '{scheme}://www.sttinfo.fi/pressroom/latest?publisherId={publisherId}{&lang}',
      '{scheme}://www.sttinfo.fi/pressroom/{publisherId}{/tail*}',
      '{scheme}://www.sttinfo.fi/rss/releases/latest?publisherId={publisherId}{&lang}',
      '{scheme}://www.sttinfo.fi/rss/announcements/latest?publisherId={publisherId}{&lang}',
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
      '{scheme}://{host}/rss/releases/latest{?lang}',
      '{scheme}://{host}/rss/announcements/latest{?lang}',
    ],
  },
])

export const nordicNewsrooms = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})
