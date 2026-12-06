import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The activity embed is `/embed/activity/{id}`. The spellings publishers pasted, under `/modern/`
// and `/app/` and with the route words swapped, answer 301 or 302 onto it or onto Garmin's sign-in,
// and the activity's page under `/app/`, `/modern/` or neither names the same activity. The host
// answers 308 from a trailing slash and 404 from its route words in capitals.
const embeds = embedRows([
  {
    key: 'activity',
    main: 'https://connect.garmin.com/embed/activity/{id}',
    aliases: [
      'https://connect.garmin.com/app/embed/activity/{id}',
      'https://connect.garmin.com/modern/embed/activity/{id}',
      'https://connect.garmin.com/activity/embed/{id}',
      'https://connect.garmin.com/app/activity/embed/{id}',
      'https://connect.garmin.com/modern/activity/embed/{id}',
      'https://connect.garmin.com/modern/activity/{id}',
      'https://connect.garmin.com/activity/{id}',
    ],
    page: 'https://connect.garmin.com/app/activity/{id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { trailingSlash: true },
}

export const garmin = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
