import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// `vkontakte.ru` answers 301 onto `vk.ru` on the same path, and `vk.com` serves the same players.
const embedHosts = { exact: ['vk.com', 'vk.ru', 'vkontakte.ru', 'vkvideo.ru'] }

// An owner id is digits, negative for a community, and splits a page path from its video id.
const ownerIdRegex = /^-?\d+$/

const checks = { oid: ownerIdRegex, id: digitsRegex }

// The player keeps the hash that unlocks a privately shared video and the start position. The
// retired `video_embed` refuses framing and serves no player, and a video's page plays on the
// player with the same ids.
const embeds = urlRows([
  {
    key: 'video',
    main: 'https://vk.ru/video_ext.php?oid={oid}&id={id}{&hash,t}',
    aliases: [
      '{scheme}://{host}/video_ext.php?oid={oid}&id={id}{&hash,t}',
      '{scheme}://{host}/video_embed?oid={oid}&id={id}{&hash,t}',
      '{scheme}://{host}/video{oid}_{id}{?t}',
    ],
  },
  {
    key: 'clip',
    main: 'https://vk.ru/clip_ext.php?oid={oid}&id={id}{&hash,t}',
    aliases: ['{scheme}://{host}/clip_ext.php?oid={oid}&id={id}{&hash,t}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { ampersandEntity: true },
}

export const vk = /* @__PURE__ */ defineTable(embeds, embedOptions)
