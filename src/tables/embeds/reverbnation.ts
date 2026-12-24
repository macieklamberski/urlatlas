import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// A widget names what it plays as a kind and a number, as `artist_1018382` or `Playlist_957851`.
// The player answers 404 for a kind in another case than its own.
const subjectRegex = /^[A-Za-z]+_\d+$/

const checks = { id: subjectRegex }

// `widget_id` picks the player, `pwc[song_ids]` one song on it, and `pwc[included_songs]` whether
// the rest of the list plays too. The apex serves the same widget, and the player answers a
// trailing slash as the same widget. The Flash players on cache.reverbnation.com no longer answer,
// and name the same subject as `id`, `emailPlaylist` or `twID`.
const embeds = embedRows([
  {
    key: 'widget',
    main: 'https://www.reverbnation.com/widget_code/html_widget/{id}?widget_id={widgetId}&pwc[included_songs]={includedSongs}&pwc[song_ids]={songIds}',
  },
  {
    key: 'widget',
    main: 'https://www.reverbnation.com/widget_code/html_widget/{id}?widget_id={widgetId}&pwc[song_ids]={songIds}',
  },
  {
    key: 'widget',
    main: 'https://www.reverbnation.com/widget_code/html_widget/{id}?widget_id={widgetId}&pwc[included_songs]={includedSongs}',
  },
  {
    key: 'widget',
    main: 'https://www.reverbnation.com/widget_code/html_widget/{id}?widget_id={widgetId}',
  },
  {
    key: 'widget',
    main: 'https://www.reverbnation.com/widget_code/html_widget/{id}',
    aliases: [
      'https://cache.reverbnation.com/widgets/swf/{revision}/{player}.swf?id={id}',
      'https://cache.reverbnation.com/widgets/swf/{revision}/{player}.swf?emailPlaylist={id}',
      'https://cache.reverbnation.com/widgets/swf/{revision}/{player}.swf?twID={id}',
    ],
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const reverbnation = defineEmbedUrls(embeds, embedOptions)
