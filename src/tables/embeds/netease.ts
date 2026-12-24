import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// The mobile host serves the `/m/` pages alone, which the main host serves too.
const embedHosts = { exact: ['music.163.com', 'y.music.163.com'] }

const checks = { id: digitsRegex }

// The player picks what it plays by `type`: 0 a playlist, 1 an album, 2 a song, 3 a program and 4
// a radio. The retired Flash widget names a song as `sid` and plays nothing today. The page of an
// item names the same item, and the site serves it in a frame of its own behind `/#/`. `isOwnHost`
// reads no page template, so the `/m/` pages are aliases of the players too.
const embeds = embedRows([
  {
    key: 'song',
    main: 'https://music.163.com/outchain/player?type=2&id={id}',
    aliases: [
      'https://music.163.com/style/swf/widget.swf?sid={id}&type=2',
      'https://music.163.com/#/song?id={id}',
      '{scheme}://{host}/m/song?id={id}',
    ],
    page: {
      main: 'https://music.163.com/song?id={id}',
      aliases: ['{scheme}://{host}/m/song?id={id}'],
    },
  },
  {
    key: 'playlist',
    main: 'https://music.163.com/outchain/player?type=0&id={id}',
    aliases: ['https://music.163.com/#/playlist?id={id}', '{scheme}://{host}/m/playlist?id={id}'],
    page: {
      main: 'https://music.163.com/playlist?id={id}',
      aliases: ['{scheme}://{host}/m/playlist?id={id}'],
    },
  },
  {
    key: 'album',
    main: 'https://music.163.com/outchain/player?type=1&id={id}',
    aliases: ['https://music.163.com/#/album?id={id}', '{scheme}://{host}/m/album?id={id}'],
    page: {
      main: 'https://music.163.com/album?id={id}',
      aliases: ['{scheme}://{host}/m/album?id={id}'],
    },
  },
  {
    key: 'program',
    main: 'https://music.163.com/outchain/player?type=3&id={id}',
    aliases: ['https://music.163.com/#/program?id={id}', '{scheme}://{host}/m/program?id={id}'],
    page: {
      main: 'https://music.163.com/program?id={id}',
      aliases: ['{scheme}://{host}/m/program?id={id}'],
    },
  },
  {
    key: 'djradio',
    main: 'https://music.163.com/outchain/player?type=4&id={id}',
    aliases: ['https://music.163.com/#/djradio?id={id}', '{scheme}://{host}/m/djradio?id={id}'],
    page: {
      main: 'https://music.163.com/djradio?id={id}',
      aliases: ['{scheme}://{host}/m/djradio?id={id}'],
    },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const netease = defineEmbedUrls(embeds, embedOptions)
