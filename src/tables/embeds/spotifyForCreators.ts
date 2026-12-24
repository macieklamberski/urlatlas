import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The player is the show's or the episode's frame under `/pod/profile/`, which `/pod/show/` answers
// 302 to. `podcasters.spotify.com` answers 301 to `creators.spotify.com`, and `anchor.fm` 302 to
// the same path on `podcasters.spotify.com`. A segment behind the episode, as its audio id, plays
// the same episode. The player reads the show from the segment after any one word behind `/pod/`,
// and an episode only behind `profile` or `show`: behind any other word it plays the show. An
// episode's page names the same episode as its player, on every host and with an audio id.
const embeds = embedRows([
  {
    key: 'episode',
    main: 'https://creators.spotify.com/pod/profile/{show}/embed/episodes/{episode}',
    aliases: [
      'https://creators.spotify.com/pod/profile/{show}/embed/episodes/{episode}/{audioId}',
      'https://creators.spotify.com/pod/show/{show}/embed/episodes/{episode}',
      'https://creators.spotify.com/pod/show/{show}/embed/episodes/{episode}/{audioId}',
      'https://podcasters.spotify.com/pod/profile/{show}/embed/episodes/{episode}',
      'https://podcasters.spotify.com/pod/profile/{show}/embed/episodes/{episode}/{audioId}',
      'https://podcasters.spotify.com/pod/show/{show}/embed/episodes/{episode}',
      'https://podcasters.spotify.com/pod/show/{show}/embed/episodes/{episode}/{audioId}',
      'https://anchor.fm/{show}/embed/episodes/{episode}',
      'https://anchor.fm/{show}/embed/episodes/{episode}/{audioId}',
      'https://anchor.fm/{show}/episodes/{episode}',
    ],
    page: {
      main: 'https://creators.spotify.com/pod/profile/{show}/episodes/{episode}',
      aliases: [
        'https://creators.spotify.com/pod/profile/{show}/episodes/{episode}/{audioId}',
        'https://creators.spotify.com/pod/show/{show}/episodes/{episode}',
        'https://creators.spotify.com/pod/show/{show}/episodes/{episode}/{audioId}',
        'https://podcasters.spotify.com/pod/profile/{show}/episodes/{episode}',
        'https://podcasters.spotify.com/pod/profile/{show}/episodes/{episode}/{audioId}',
        'https://podcasters.spotify.com/pod/show/{show}/episodes/{episode}',
        'https://podcasters.spotify.com/pod/show/{show}/episodes/{episode}/{audioId}',
        'https://anchor.fm/{show}/episodes/{episode}',
        'https://anchor.fm/{show}/episodes/{episode}/{audioId}',
      ],
    },
  },
  {
    key: 'show',
    main: 'https://creators.spotify.com/pod/profile/{show}/embed',
    aliases: [
      'https://creators.spotify.com/pod/{route}/{show}/embed',
      'https://creators.spotify.com/pod/{route}/{show}/embed/episodes/{episode}',
      'https://creators.spotify.com/pod/{route}/{show}/embed/episodes/{episode}/{audioId}',
      'https://podcasters.spotify.com/pod/{route}/{show}/embed',
      'https://podcasters.spotify.com/pod/{route}/{show}/embed/episodes/{episode}',
      'https://podcasters.spotify.com/pod/{route}/{show}/embed/episodes/{episode}/{audioId}',
      'https://anchor.fm/{show}/embed',
    ],
  },
])

// An embed keeps no parameter and no fragment its rows do not name, as WordPress's `#?secret=`.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const spotifyForCreators = defineEmbedUrls(embeds, embedOptions)
