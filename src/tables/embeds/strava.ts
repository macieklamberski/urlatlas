import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The apex and the retired `app` host answer 301 onto `www.strava.com`.
const pageHosts = { subdomain: ['strava.com'] }

// `embed.js` frames an activity on `/activity/{activityId}` and a route on `/route/{routeId}`, and
// the activity's and the route's pages name the same item. The retired apex embed,
// `/activities/{activityId}/embed/{embedToken}`, and its older `/runs/` spelling answer 404, and
// their ids play on the embed. `token` opens an activity that is not public, so an activity row
// with it names no page. Strava embeds only a public route, which plays the same with its token, a
// made-up one or none, so a route's token is dropped and every route names its page. The embed
// answers in capitals and from a trailing slash, the page 301 from a trailing slash. An athlete's
// summary and latest rides widgets and a club's latest rides widget frame on the page host, and
// their token is the widget's address: the page answers 404 to another one. A club widget lists its
// rides for `show_rides=true` and shows its summary otherwise. A segment's leaderboard frames on
// the page host alone, `/segments/{segmentId}/embed`, and the segment's page names the same
// segment. It answers 404 in capitals and 301 from a trailing slash.
const embeds = embedRows([
  {
    key: 'activity',
    main: 'https://strava-embeds.com/activity/{activityId}?token={token}',
  },
  {
    key: 'activity',
    main: 'https://strava-embeds.com/activity/{activityId}',
    aliases: [
      '{scheme}://{host}/activities/{activityId}/embed/{embedToken}',
      '{scheme}://{host}/runs/{activityId}/embed/{embedToken}',
      '{scheme}://{host}/activities/{activityId}',
    ],
    page: { main: 'https://www.strava.com/activities/{activityId}' },
  },
  {
    key: 'route',
    main: 'https://strava-embeds.com/route/{routeId}',
    aliases: ['{scheme}://{host}/routes/{routeId}'],
    page: { main: 'https://www.strava.com/routes/{routeId}' },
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
  {
    key: 'segment',
    main: 'https://www.strava.com/segments/{segmentId}/embed',
    aliases: [
      '{scheme}://{host}/segments/{segmentId}/embed',
      '{scheme}://{host}/segments/{segmentId}',
    ],
    page: { main: 'https://www.strava.com/segments/{segmentId}' },
  },
])

const embedOptions = {
  hosts: pageHosts,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { ampersandEntity: true, textCase: true, trailingSlash: true },
}

export const strava = defineEmbedUrls(embeds, embedOptions)
