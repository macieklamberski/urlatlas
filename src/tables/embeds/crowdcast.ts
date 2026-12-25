import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The apex answers with a redirect onto www.
const hosts = { exact: ['www.crowdcast.io', 'crowdcast.io'] }

// The embed code of an event frames the event's own page, `/c/{eventCode}`. An older address is
// `/e/{slug}`, which redirects to the code `{slug}_1`, while `/c/{slug}` is another event or none.
// A session's address, `/c/{eventCode}/{session}`, draws the same page of the whole event. An event
// opens only in lowercase: `/e/Stella-Lee` answers an empty page, `/e/stella-lee` the event.
const embeds = embedRows([
  {
    key: 'event',
    main: 'https://www.crowdcast.io/c/{slug}_1',
    aliases: ['{scheme}://{host}/c/{slug}_1{/tail*}', '{scheme}://{host}/e/{slug}{/tail*}'],
    page: { main: 'https://www.crowdcast.io/c/{slug}_1' },
  },
  {
    key: 'event',
    main: 'https://www.crowdcast.io/c/{eventCode}',
    aliases: ['{scheme}://{host}/c/{eventCode}{/tail*}'],
    page: { main: 'https://www.crowdcast.io/c/{eventCode}' },
  },
  // The embed code of a clip frames its page with `embed=1`.
  {
    key: 'clip',
    main: 'https://www.crowdcast.io/clips/{clipId}?embed=1',
    page: {
      main: 'https://www.crowdcast.io/clips/{clipId}',
      aliases: ['{scheme}://{host}/clips/{clipId}{/tail*}'],
    },
  },
])

const embedOptions = {
  hosts,
  isQueryKept: false,
  lenient: {
    ampersandEntity: true,
    textCase: true,
    trailingSlash: true,
    valueCase: ['slug', 'eventCode'],
  },
}

export const crowdcast = defineEmbedUrls(embeds, embedOptions)
