import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The eight ABC owned stations, on one site platform and one video id space.
const stationHosts = {
  exact: [
    '6abc.com', // Philadelphia
    'abc11.com', // Raleigh-Durham
    'abc13.com', // Houston
    'abc30.com', // Fresno
    'abc7.com', // Los Angeles
    'abc7chicago.com',
    'abc7news.com', // San Francisco
    'abc7ny.com',
  ],
}

// A station's pages write the player as `{station}/video/embed?pid={pid}`, which answers 302 onto
// `/video/embed/?pid={pid}`. A pid plays on every station's host, each with its own branding, so
// the main URL keeps the station. The clip's page names the same clip.
const embeds = embedRows([
  {
    key: 'video',
    main: '{scheme}://{host}/video/embed?pid={pid}',
    aliases: ['{scheme}://{host}/videoClip/{pid}'],
    page: 'https://{host}/videoClip/{pid}/',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: stationHosts,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const abcotv = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
