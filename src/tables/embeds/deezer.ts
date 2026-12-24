import { isLocaleOrRegion } from 'trousse'
import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

const checks = { id: digitsRegex, language: isLocaleOrRegion }

// The widget names a theme, the item's kind and its id, and the main URL writes the dark theme
// Deezer's share dialog writes. The widget answers the same page for any id and any theme. The
// plugin player answers 308 onto the widget, and names a track as `tracks`, an episode as
// `episodes` and a show as `podcast` too. A language or country in front of its route answers 302
// onto the plugin player. The Flash players answer 404 today, and old posts still carry them: three
// name a track through `idSong`, and two a playlist through `path` or `pid`. An artist's widget
// shows nothing, so no row names one. An item's page answers 301 onto the page in the reader's
// language, which names the same item.
const embeds = embedRows([
  {
    key: 'track',
    main: 'https://widget.deezer.com/widget/dark/track/{id}',
    aliases: [
      'https://widget.deezer.com/widget/{theme}/track/{id}',
      'https://www.deezer.com/plugins/player?type=track&id={id}',
      'https://www.deezer.com/{language}/plugins/player?type=track&id={id}',
      'https://www.deezer.com/plugins/player?type=tracks&id={id}',
      'https://www.deezer.com/{language}/plugins/player?type=tracks&id={id}',
      'https://www.deezer.com/embedded/small-widget-v2.swf?idSong={id}',
      'https://www.deezer.com/embedded/small-widget.swf?idSong={id}',
      'https://www.deezer.com/swf/singlePlayer.swf?idSong={id}',
    ],
    page: {
      main: 'https://www.deezer.com/track/{id}',
      aliases: ['https://www.deezer.com/{language}/track/{id}'],
    },
  },
  {
    key: 'album',
    main: 'https://widget.deezer.com/widget/dark/album/{id}',
    aliases: [
      'https://widget.deezer.com/widget/{theme}/album/{id}',
      'https://www.deezer.com/plugins/player?type=album&id={id}',
      'https://www.deezer.com/{language}/plugins/player?type=album&id={id}',
    ],
    page: {
      main: 'https://www.deezer.com/album/{id}',
      aliases: ['https://www.deezer.com/{language}/album/{id}'],
    },
  },
  {
    key: 'playlist',
    main: 'https://widget.deezer.com/widget/dark/playlist/{id}',
    aliases: [
      'https://widget.deezer.com/widget/{theme}/playlist/{id}',
      'https://www.deezer.com/plugins/player?type=playlist&id={id}',
      'https://www.deezer.com/{language}/plugins/player?type=playlist&id={id}',
      'https://www.deezer.com/embedded/widget.swf?path={id}',
      'https://www.deezer.com/embed/player?pid={id}',
    ],
    page: {
      main: 'https://www.deezer.com/playlist/{id}',
      aliases: ['https://www.deezer.com/{language}/playlist/{id}'],
    },
  },
  {
    key: 'episode',
    main: 'https://widget.deezer.com/widget/dark/episode/{id}',
    aliases: [
      'https://widget.deezer.com/widget/{theme}/episode/{id}',
      'https://www.deezer.com/plugins/player?type=episode&id={id}',
      'https://www.deezer.com/{language}/plugins/player?type=episode&id={id}',
      'https://www.deezer.com/plugins/player?type=episodes&id={id}',
      'https://www.deezer.com/{language}/plugins/player?type=episodes&id={id}',
    ],
    page: {
      main: 'https://www.deezer.com/episode/{id}',
      aliases: ['https://www.deezer.com/{language}/episode/{id}'],
    },
  },
  {
    key: 'show',
    main: 'https://widget.deezer.com/widget/dark/show/{id}',
    aliases: [
      'https://widget.deezer.com/widget/{theme}/show/{id}',
      'https://www.deezer.com/plugins/player?type=show&id={id}',
      'https://www.deezer.com/{language}/plugins/player?type=show&id={id}',
      'https://www.deezer.com/plugins/player?type=podcast&id={id}',
      'https://www.deezer.com/{language}/plugins/player?type=podcast&id={id}',
    ],
    page: {
      main: 'https://www.deezer.com/show/{id}',
      aliases: ['https://www.deezer.com/{language}/show/{id}'],
    },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const deezer = defineEmbedUrls(embeds, embedOptions)
