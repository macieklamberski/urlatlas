import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The activity embed is `/embed/activity/{id}` and the course embed `/embed/course/{id}`, their
// numbers being two id spaces. The spellings publishers pasted, under `/modern/` and `/app/` and
// with the route words swapped, answer 301 or 302 onto the embed or onto Garmin's sign-in, and the
// item's page under `/app/`, `/modern/` or neither names the same item. The host answers 308 from a
// trailing slash and 404 from its route words in capitals.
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
    page: { main: 'https://connect.garmin.com/app/activity/{id}' },
  },
  {
    key: 'course',
    main: 'https://connect.garmin.com/embed/course/{id}',
    aliases: [
      'https://connect.garmin.com/app/embed/course/{id}',
      'https://connect.garmin.com/modern/embed/course/{id}',
      'https://connect.garmin.com/course/embed/{id}',
      'https://connect.garmin.com/app/course/embed/{id}',
      'https://connect.garmin.com/modern/course/embed/{id}',
      'https://connect.garmin.com/modern/course/{id}',
      'https://connect.garmin.com/course/{id}',
    ],
    page: { main: 'https://connect.garmin.com/app/course/{id}' },
  },
])

const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { trailingSlash: true },
}

export const garmin = defineEmbedUrls(embeds, embedOptions)
