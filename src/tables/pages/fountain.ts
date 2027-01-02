import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['fountain.fm', 'play.fountain.fm', 'feeds.fountain.fm'] }

// The id of a feed is not the id of its show, so the feed reads as the home page.
const pages = urlRows([
  {
    key: 'show',
    main: '{scheme}://fountain.fm/show/{showId}',
    aliases: [
      '{scheme}://play.fountain.fm/show/{showId}',
      '{scheme}://play.fountain.fm/app/show/{showId}',
    ],
  },
  {
    key: 'album',
    main: '{scheme}://fountain.fm/album/{albumId}',
    aliases: [
      '{scheme}://play.fountain.fm/album/{albumId}',
      '{scheme}://play.fountain.fm/app/album/{albumId}',
    ],
  },
  {
    key: 'episode',
    main: '{scheme}://fountain.fm/episode/{episodeId}',
    aliases: [
      '{scheme}://play.fountain.fm/episode/{episodeId}',
      '{scheme}://play.fountain.fm/app/episode/{episodeId}',
    ],
  },
  {
    key: 'home',
    main: '{scheme}://fountain.fm/',
    aliases: ['{scheme}://feeds.fountain.fm/{podcastId}'],
  },
])

export const fountain = definePageUrls(pages, { lenient: { trailingSlash: true } })
