import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The apex answers with a redirect onto www.
const hosts = { exact: ['www.crowdcast.io', 'crowdcast.io'] }

// The embed code of an event frames the event's own page, `/c/{eventCode}`. An older address is
// `/e/{slug}`, which redirects to the code `{slug}_1`, while `/c/{slug}` is another event or none.
const embeds = embedRows([
  {
    key: 'event',
    main: 'https://www.crowdcast.io/c/{slug}_1',
    aliases: [
      '{scheme}://{host}/c/{slug}_1',
      '{scheme}://{host}/c/{slug}_1/register{/tail*}',
      '{scheme}://{host}/c/{slug}_1/clips{/tail*}',
      '{scheme}://{host}/c/{slug}_1/q{/tail*}',
      '{scheme}://{host}/e/{slug}',
      '{scheme}://{host}/e/{slug}/register{/tail*}',
      '{scheme}://{host}/e/{slug}/clips{/tail*}',
      '{scheme}://{host}/e/{slug}/q{/tail*}',
    ],
    page: { main: 'https://www.crowdcast.io/c/{slug}_1' },
  },
  // The segment after a code picks one session of an event, by its place or its hash.
  {
    key: 'session',
    main: 'https://www.crowdcast.io/c/{slug}_1/{session}',
    aliases: [
      '{scheme}://{host}/c/{slug}_1/{session}{/tail*}',
      '{scheme}://{host}/e/{slug}/{session}{/tail*}',
    ],
    page: { main: 'https://www.crowdcast.io/c/{slug}_1/{session}' },
  },
  {
    key: 'event',
    main: 'https://www.crowdcast.io/c/{eventCode}',
    aliases: [
      '{scheme}://{host}/c/{eventCode}',
      '{scheme}://{host}/c/{eventCode}/register{/tail*}',
      '{scheme}://{host}/c/{eventCode}/clips{/tail*}',
      '{scheme}://{host}/c/{eventCode}/q{/tail*}',
    ],
    page: { main: 'https://www.crowdcast.io/c/{eventCode}' },
  },
  {
    key: 'session',
    main: 'https://www.crowdcast.io/c/{eventCode}/{session}',
    aliases: ['{scheme}://{host}/c/{eventCode}/{session}{/tail*}'],
    page: { main: 'https://www.crowdcast.io/c/{eventCode}/{session}' },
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
  lenient: { ampersandEntity: true, textCase: true, trailingSlash: true },
}

export const crowdcast = defineEmbedUrls(embeds, embedOptions)
