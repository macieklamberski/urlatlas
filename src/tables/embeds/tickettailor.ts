import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex, hexRegex } from '../../utils/urls.js'

// An event and a checkout's event are numbered, and a checkout answers 404 without its checksum.
const checks = { eventId: digitsRegex, checksum: hexRegex }

// The inline widget frames the page its `data-url` names with `widget=true`: a box office's event
// list, an event, its date picker or a checkout. A build of an event writes its date picker unless
// it selects the `event` variant.
const embeds = embedRows([
  {
    key: 'boxOffice',
    main: 'https://www.tickettailor.com/all-tickets/{box}/?widget=true',
    page: { main: 'https://www.tickettailor.com/all-tickets/{box}/' },
  },
  {
    key: 'event',
    variant: 'selectDate',
    main: 'https://www.tickettailor.com/events/{box}/{eventId}/select-date?widget=true',
    page: { main: 'https://www.tickettailor.com/events/{box}/{eventId}/select-date' },
  },
  {
    key: 'event',
    variant: 'event',
    main: 'https://www.tickettailor.com/events/{box}/{eventId}?widget=true',
    page: { main: 'https://www.tickettailor.com/events/{box}/{eventId}' },
  },
  {
    key: 'checkout',
    main: 'https://www.tickettailor.com/checkout/new-session/id/{eventId}/chk/{checksum}/?widget=true',
    aliases: ['https://www.tickettailor.com/checkout/new-session/id/{eventId}/chk/{checksum}/'],
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { ampersandEntity: true, hostWww: true, trailingSlash: true },
}

export const tickettailor = defineEmbedUrls(embeds, embedOptions)
