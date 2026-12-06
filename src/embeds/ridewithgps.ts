import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// An event's page answers 301 onto `/events/{eventId}-{slug}`, and the digits end the id there.
const checks = { eventId: digitsRegex }

// The map is `/embeds` with the kind in `type` and the id in `id`, or for an event in `eventId`.
// The older `/routes/{id}/embed` and `/trips/{id}/embed` answer 302 onto it, and the item's page
// names the same item. `privacyCode` opens a route or trip that is not public. The host answers
// 301 from www and 404 from its route words in capitals.
const embeds = embedRows([
  {
    key: 'route',
    main: 'https://ridewithgps.com/embeds?type=route&id={id}{&privacyCode}',
    aliases: [
      'https://ridewithgps.com/routes/{id}/embed{?privacyCode}',
      'https://ridewithgps.com/routes/{id}{?privacyCode}',
    ],
  },
  {
    key: 'trip',
    main: 'https://ridewithgps.com/embeds?type=trip&id={id}{&privacyCode}',
    aliases: [
      'https://ridewithgps.com/trips/{id}/embed{?privacyCode}',
      'https://ridewithgps.com/trips/{id}{?privacyCode}',
    ],
  },
  {
    key: 'event',
    main: 'https://ridewithgps.com/embeds?type=event&eventId={eventId}',
    aliases: [
      'https://ridewithgps.com/events/{eventId}-{slug}',
      'https://ridewithgps.com/events/{eventId}',
    ],
    page: 'https://ridewithgps.com/events/{eventId}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { ampersandEntity: true, hostWww: true, trailingSlash: true },
}

export const ridewithgps = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
