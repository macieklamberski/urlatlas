import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// `secure.` and the apex answer 302 onto `app.` with the query kept, and so does `www.`.
// Squarespace Scheduling's host serves the same scheduler under the same owners.
const schedulerHosts = {
  exact: [
    'app.acuityscheduling.com',
    'secure.acuityscheduling.com',
    'acuityscheduling.com',
    'app.squarespacescheduling.com',
  ],
}

// The embed code frames the scheduler as `schedule.php?owner={owner}`, which answers 302 onto a
// `/schedule/{hash}` path only the server derives. `appointmentType`, `calendarID` and `location`
// pick what the scheduler offers. The "Book now" button's script names the same owner.
const embeds = urlRows([
  {
    key: 'scheduler',
    main: 'https://app.acuityscheduling.com/schedule.php?owner={owner}{&appointmentType,calendarID,location}',
    aliases: [
      '{scheme}://{host}/schedule.php?owner={owner}{&appointmentType,calendarID,location}',
      'https://embed.acuityscheduling.com/embed/button/{owner}.js',
    ],
  },
])

// A scheduler keeps no parameter its rows do not name.
const embedOptions = {
  hosts: schedulerHosts,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true },
}

export const acuityscheduling = /* @__PURE__ */ defineTable(embeds, embedOptions)
