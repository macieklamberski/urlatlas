import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// The digits of an activity urn, which a post page carries between its slug and its token.
const checks = { activityId: digitsRegex }

// The frame names a post by its urn, a share, activity or ugcPost urn alike, escaped colons
// included, and the post page names it the same way. A shared post page names the activity after
// a slug of its text and before a token, and an activity frame reads as `activityId`. The frame
// shows the same post on the apex host and with a trailing slash. The route words answer 404 in
// capitals.
const embeds = embedRows([
  {
    key: 'post',
    main: 'https://www.linkedin.com/embed/feed/update/urn:li:activity:{activityId}',
    aliases: ['{scheme}://www.linkedin.com/posts/{slug}-activity-{activityId}-{token}'],
    page: 'https://www.linkedin.com/feed/update/urn:li:activity:{activityId}',
  },
  {
    key: 'post',
    main: 'https://www.linkedin.com/embed/feed/update/{urn}',
    aliases: ['{scheme}://www.linkedin.com/feed/update/{urn}'],
    page: 'https://www.linkedin.com/feed/update/{urn}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const linkedin = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
