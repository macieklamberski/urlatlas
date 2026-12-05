import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const checks = { id: digitsRegex }

// The player picks what it plays by `type`: 0 a playlist, 1 an album, 2 a song, 3 a program and 4
// a radio. The retired Flash widget names a song as `sid` and plays nothing today. The page of an
// item names the same item, and the site serves it in a frame of its own behind `/#/`.
const embeds = pageRows([
  {
    key: 'song',
    main: 'https://music.163.com/outchain/player?type=2&id={id}',
    aliases: [
      'https://music.163.com/style/swf/widget.swf?sid={id}&type=2',
      'https://music.163.com/song?id={id}',
      'https://music.163.com/#/song?id={id}',
    ],
  },
  {
    key: 'playlist',
    main: 'https://music.163.com/outchain/player?type=0&id={id}',
    aliases: ['https://music.163.com/playlist?id={id}', 'https://music.163.com/#/playlist?id={id}'],
  },
  {
    key: 'album',
    main: 'https://music.163.com/outchain/player?type=1&id={id}',
    aliases: ['https://music.163.com/album?id={id}', 'https://music.163.com/#/album?id={id}'],
  },
  {
    key: 'program',
    main: 'https://music.163.com/outchain/player?type=3&id={id}',
    aliases: ['https://music.163.com/program?id={id}', 'https://music.163.com/#/program?id={id}'],
  },
  {
    key: 'djradio',
    main: 'https://music.163.com/outchain/player?type=4&id={id}',
    aliases: ['https://music.163.com/djradio?id={id}', 'https://music.163.com/#/djradio?id={id}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const netease = /* @__PURE__ */ defineTable(embeds, embedOptions)
