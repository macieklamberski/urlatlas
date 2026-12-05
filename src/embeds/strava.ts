import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// The apex and the retired `app` host answer 301 onto `www.strava.com`.
const pageHosts = { subdomain: ['strava.com'] }

// `embed.js` frames an activity on `/activity/{activityId}` and a route on `/route/{routeId}`, and
// the activity's and the route's pages name the same item. The retired apex embed,
// `/activities/{activityId}/embed/{embedToken}`, and its older `/runs/` spelling answer 404, and
// their ids play on the player. `token` opens an item that is not public. The player answers in
// capitals and from a trailing slash, the page 301 from a trailing slash. An athlete's summary and
// latest rides widgets and a club's latest rides widget frame on the page host, and their token is
// the widget's address: the page answers 404 to another one. A club widget lists its rides for
// `show_rides=true` and shows its summary otherwise.
const embeds = urlRows([
  {
    key: 'activity',
    main: 'https://strava-embeds.com/activity/{activityId}{?token}',
    aliases: [
      '{scheme}://{host}/activities/{activityId}/embed/{embedToken}',
      '{scheme}://{host}/runs/{activityId}/embed/{embedToken}',
      '{scheme}://{host}/activities/{activityId}',
    ],
  },
  {
    key: 'route',
    main: 'https://strava-embeds.com/route/{routeId}{?token}',
    aliases: ['{scheme}://{host}/routes/{routeId}'],
  },
  {
    key: 'athlete',
    main: 'https://www.strava.com/athletes/{athleteId}/activity-summary/{token}',
    aliases: ['{scheme}://{host}/athletes/{athleteId}/activity-summary/{token}'],
  },
  {
    key: 'athlete-rides',
    main: 'https://www.strava.com/athletes/{athleteId}/latest-rides/{token}',
    aliases: ['{scheme}://{host}/athletes/{athleteId}/latest-rides/{token}'],
  },
  {
    key: 'club-rides',
    main: 'https://www.strava.com/clubs/{clubId}/latest-rides/{token}{?show_rides}',
    aliases: ['{scheme}://{host}/clubs/{clubId}/latest-rides/{token}{?show_rides}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: pageHosts,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { ampersandEntity: true, textCase: true, trailingSlash: true },
}

export const strava = /* @__PURE__ */ defineTable(embeds, embedOptions)
