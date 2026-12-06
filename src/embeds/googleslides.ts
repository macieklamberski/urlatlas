import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { ampersandlessRegex, digitsRegex } from '../utils/urls.js'

// A share link writes flags behind the slide in its fragment, cut off at the first `&`.
const checks = { startSlide: ampersandlessRegex, account: digitsRegex }

// The slide the deck opens on. `loop` and `delayms` only shape auto-advance, which `start` turns
// on, and starting playback is the reader's call.
const deckQuery = '{?slide}'
const legacyQuery = '{&slide}'

// `/presentation/d/e/{publishedId}` names a deck published to the web and `/presentation/d/{id}`
// names it by its Drive file id. Each frames on `/embed`, and `/pub` refuses framing with
// `x-frame-options: SAMEORIGIN`. `/pubembed` serves the same embed, and the deck's other pages
// name the same deck. The legacy `/presentation/embed?id={id}` answers 301 onto
// `/presentation/d/{id}/embed`. A Workspace prefix, `/a/{workspace}/`, and an account index,
// `/u/{account}/`, only pick the sign-in and serve the same deck. A share link writes the slide it
// opens on in the fragment. The route words answer 404 in capitals and with a trailing slash.
const embeds = embedRows([
  {
    key: 'deck',
    main: `https://docs.google.com/presentation/d/e/{publishedId}/embed${deckQuery}#slide={startSlide}`,
    aliases: [
      `https://docs.google.com/presentation/d/e/{publishedId}/pub${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/d/e/{publishedId}/pubembed${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/d/e/{publishedId}/edit${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/d/e/{publishedId}/preview${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/d/e/{publishedId}${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/a/{workspace}/presentation/d/e/{publishedId}/embed${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/u/{account}/d/e/{publishedId}/embed${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/a/{workspace}/presentation/d/e/{publishedId}/pub${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/u/{account}/d/e/{publishedId}/pub${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/a/{workspace}/presentation/d/e/{publishedId}/pubembed${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/u/{account}/d/e/{publishedId}/pubembed${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/a/{workspace}/presentation/d/e/{publishedId}/edit${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/u/{account}/d/e/{publishedId}/edit${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/a/{workspace}/presentation/d/e/{publishedId}/preview${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/u/{account}/d/e/{publishedId}/preview${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/a/{workspace}/presentation/d/e/{publishedId}${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/u/{account}/d/e/{publishedId}${deckQuery}#slide={startSlide}`,
    ],
    page: 'https://docs.google.com/presentation/d/e/{publishedId}/pub',
  },
  {
    key: 'deck',
    main: `https://docs.google.com/presentation/d/e/{publishedId}/embed${deckQuery}`,
    aliases: [
      `https://docs.google.com/presentation/d/e/{publishedId}/pub${deckQuery}`,
      `https://docs.google.com/presentation/d/e/{publishedId}/pubembed${deckQuery}`,
      `https://docs.google.com/presentation/d/e/{publishedId}/edit${deckQuery}`,
      `https://docs.google.com/presentation/d/e/{publishedId}/preview${deckQuery}`,
      `https://docs.google.com/presentation/d/e/{publishedId}${deckQuery}`,
      `https://docs.google.com/a/{workspace}/presentation/d/e/{publishedId}/embed${deckQuery}`,
      `https://docs.google.com/presentation/u/{account}/d/e/{publishedId}/embed${deckQuery}`,
      `https://docs.google.com/a/{workspace}/presentation/d/e/{publishedId}/pub${deckQuery}`,
      `https://docs.google.com/presentation/u/{account}/d/e/{publishedId}/pub${deckQuery}`,
      `https://docs.google.com/a/{workspace}/presentation/d/e/{publishedId}/pubembed${deckQuery}`,
      `https://docs.google.com/presentation/u/{account}/d/e/{publishedId}/pubembed${deckQuery}`,
      `https://docs.google.com/a/{workspace}/presentation/d/e/{publishedId}/edit${deckQuery}`,
      `https://docs.google.com/presentation/u/{account}/d/e/{publishedId}/edit${deckQuery}`,
      `https://docs.google.com/a/{workspace}/presentation/d/e/{publishedId}/preview${deckQuery}`,
      `https://docs.google.com/presentation/u/{account}/d/e/{publishedId}/preview${deckQuery}`,
      `https://docs.google.com/a/{workspace}/presentation/d/e/{publishedId}${deckQuery}`,
      `https://docs.google.com/presentation/u/{account}/d/e/{publishedId}${deckQuery}`,
    ],
    page: 'https://docs.google.com/presentation/d/e/{publishedId}/pub',
  },
  {
    key: 'deck',
    main: `https://docs.google.com/presentation/d/{id}/embed${deckQuery}#slide={startSlide}`,
    aliases: [
      `https://docs.google.com/presentation/d/{id}/pub${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/d/{id}/pubembed${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/d/{id}/edit${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/d/{id}/edit${deckQuery}#slide={startSlide}&{+flags}`,
      `https://docs.google.com/presentation/d/{id}/preview${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/d/{id}${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/a/{workspace}/presentation/d/{id}/embed${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/u/{account}/d/{id}/embed${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/a/{workspace}/presentation/d/{id}/pub${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/u/{account}/d/{id}/pub${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/a/{workspace}/presentation/d/{id}/pubembed${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/u/{account}/d/{id}/pubembed${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/a/{workspace}/presentation/d/{id}/edit${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/u/{account}/d/{id}/edit${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/a/{workspace}/presentation/d/{id}/edit${deckQuery}#slide={startSlide}&{+flags}`,
      `https://docs.google.com/presentation/u/{account}/d/{id}/edit${deckQuery}#slide={startSlide}&{+flags}`,
      `https://docs.google.com/a/{workspace}/presentation/d/{id}/preview${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/u/{account}/d/{id}/preview${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/a/{workspace}/presentation/d/{id}${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/u/{account}/d/{id}${deckQuery}#slide={startSlide}`,
      `https://docs.google.com/presentation/embed?id={id}${legacyQuery}#slide={startSlide}`,
      `https://docs.google.com/a/{workspace}/presentation/embed?id={id}${legacyQuery}#slide={startSlide}`,
    ],
    page: 'https://docs.google.com/presentation/d/{id}/pub',
  },
  {
    key: 'deck',
    main: `https://docs.google.com/presentation/d/{id}/embed${deckQuery}`,
    aliases: [
      `https://docs.google.com/presentation/d/{id}/pub${deckQuery}`,
      `https://docs.google.com/presentation/d/{id}/pubembed${deckQuery}`,
      `https://docs.google.com/presentation/d/{id}/edit${deckQuery}`,
      `https://docs.google.com/presentation/d/{id}/preview${deckQuery}`,
      `https://docs.google.com/presentation/d/{id}${deckQuery}`,
      `https://docs.google.com/a/{workspace}/presentation/d/{id}/embed${deckQuery}`,
      `https://docs.google.com/presentation/u/{account}/d/{id}/embed${deckQuery}`,
      `https://docs.google.com/a/{workspace}/presentation/d/{id}/pub${deckQuery}`,
      `https://docs.google.com/presentation/u/{account}/d/{id}/pub${deckQuery}`,
      `https://docs.google.com/a/{workspace}/presentation/d/{id}/pubembed${deckQuery}`,
      `https://docs.google.com/presentation/u/{account}/d/{id}/pubembed${deckQuery}`,
      `https://docs.google.com/a/{workspace}/presentation/d/{id}/edit${deckQuery}`,
      `https://docs.google.com/presentation/u/{account}/d/{id}/edit${deckQuery}`,
      `https://docs.google.com/a/{workspace}/presentation/d/{id}/preview${deckQuery}`,
      `https://docs.google.com/presentation/u/{account}/d/{id}/preview${deckQuery}`,
      `https://docs.google.com/a/{workspace}/presentation/d/{id}${deckQuery}`,
      `https://docs.google.com/presentation/u/{account}/d/{id}${deckQuery}`,
      `https://docs.google.com/presentation/embed?id={id}${legacyQuery}`,
      `https://docs.google.com/a/{workspace}/presentation/embed?id={id}${legacyQuery}`,
    ],
    page: 'https://docs.google.com/presentation/d/{id}/pub',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
}

export const googleslides = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
