import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// An event's page answers 301 onto `/events/{eventId}-{slug}`, and the digits end the id there.
const checks = { eventId: digitsRegex }

// The map is `/embeds` with the kind in `type` and the id in `id`, or for an event in `eventId`.
// The older `/routes/{id}/embed` and `/trips/{id}/embed` answer 302 onto it, and the item's page
// names the same item. `privacyCode` opens a route or trip that is not public, so a row with it
// names no page: the page answers 403 without it. The host answers 301 from www and 404 from its
// route words in capitals. The map draws `title` as its heading in place of the item's own name,
// so the main URL keeps it.
const embeds = embedRows([
  {
    key: 'route',
    main: 'https://ridewithgps.com/embeds?type=route&id={id}&privacyCode={privacyCode}{&title}',
    aliases: [
      'https://ridewithgps.com/routes/{id}/embed?privacyCode={privacyCode}',
      'https://ridewithgps.com/routes/{id}?privacyCode={privacyCode}',
    ],
  },
  {
    key: 'route',
    main: 'https://ridewithgps.com/embeds?type=route&id={id}{&title}',
    aliases: ['https://ridewithgps.com/routes/{id}/embed', 'https://ridewithgps.com/routes/{id}'],
    page: 'https://ridewithgps.com/routes/{id}',
  },
  {
    key: 'trip',
    main: 'https://ridewithgps.com/embeds?type=trip&id={id}&privacyCode={privacyCode}{&title}',
    aliases: [
      'https://ridewithgps.com/trips/{id}/embed?privacyCode={privacyCode}',
      'https://ridewithgps.com/trips/{id}?privacyCode={privacyCode}',
    ],
  },
  {
    key: 'trip',
    main: 'https://ridewithgps.com/embeds?type=trip&id={id}{&title}',
    aliases: ['https://ridewithgps.com/trips/{id}/embed', 'https://ridewithgps.com/trips/{id}'],
    page: 'https://ridewithgps.com/trips/{id}',
  },
  {
    key: 'event',
    main: 'https://ridewithgps.com/embeds?type=event&eventId={eventId}{&title}',
    aliases: [
      'https://ridewithgps.com/events/{eventId}-{slug}',
      'https://ridewithgps.com/events/{eventId}',
    ],
    page: 'https://ridewithgps.com/events/{eventId}',
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { ampersandEntity: true, hostWww: true, trailingSlash: true },
}

export const ridewithgps = defineEmbedUrls(embeds, embedOptions)
