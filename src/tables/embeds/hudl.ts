import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// The player matches its route words in any case and its ids only as written, and serves a
// trailing slash. The apex answers 301 onto `www`. A video is `{kind}/{owner}/{id}` or a bare id,
// and its page refuses framing. Kind 2 is a team's reel and kind 3 an athlete's.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://www.hudl.com/embed/video/{kind}/{owner}/{id}',
    page: { main: 'https://www.hudl.com/video/{kind}/{owner}/{id}' },
  },
  // A team's reel. It sits below the kind row, so its main URL reads there and gives the kind.
  {
    key: 'video',
    main: 'https://www.hudl.com/embed/video/2/{owner}/{id}',
    aliases: ['https://www.hudl.com/embed/team/{owner}/highlights/{id}'],
    page: { main: 'https://www.hudl.com/video/2/{owner}/{id}' },
  },
  {
    key: 'video',
    main: 'https://www.hudl.com/embed/video/{id}',
    page: { main: 'https://www.hudl.com/video/{id}' },
  },
  // Only a numbered reel has a page under the athlete, and any other redirects to the profile.
  {
    key: 'athlete',
    main: 'https://www.hudl.com/embed/athlete/{athleteId}/highlights/{reel}',
    page: { main: 'https://www.hudl.com/athlete/{athleteId}/highlights/{reel}' },
    checks: { reel: digitsRegex },
  },
  {
    key: 'athlete',
    main: 'https://www.hudl.com/embed/athlete/{athleteId}/highlights/{reel}',
    page: { main: 'https://www.hudl.com/video/3/{athleteId}/{reel}' },
  },
])

const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const hudl = defineEmbedUrls(embeds, embedOptions)
