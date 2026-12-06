import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// `vkontakte.ru` answers 301 onto `vk.ru` on the same path, and `vk.com` serves the same players
// and widgets. `vkvideo.ru` serves the players and sends a widget to a login page.
const embedHosts = { exact: ['vk.com', 'vk.ru', 'vkontakte.ru', 'vkvideo.ru'] }

// An owner id is digits, negative for a community, and splits a page path from its video id.
const ownerIdRegex = /^-?\d+$/

const checks = { oid: ownerIdRegex, id: digitsRegex }

// The player keeps the hash that unlocks a privately shared video and the start position. The
// retired `video_embed` refuses framing and serves no player, and a video's page plays on the
// player with the same ids. The post, playlist, podcast and poll widgets are the frames
// `openapi.js` fills a widget's div with. A post answers an error page without its hash, and a
// poll made under an app without that app's id.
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
  {
    key: 'post',
    main: 'https://vk.ru/widget_post.php?owner_id={ownerId}&post_id={postId}{&hash}',
    aliases: ['{scheme}://{host}/widget_post.php?owner_id={ownerId}&post_id={postId}{&hash}'],
  },
  {
    key: 'playlist',
    main: 'https://vk.ru/widget_playlist.php?oid={ownerId}&pid={playlistId}{&hash}',
    aliases: ['{scheme}://{host}/widget_playlist.php?oid={ownerId}&pid={playlistId}{&hash}'],
  },
  {
    key: 'podcast',
    main: 'https://vk.ru/widget_podcast.php?episode={episode}',
    aliases: ['{scheme}://{host}/widget_podcast.php?episode={episode}'],
  },
  {
    key: 'poll',
    main: 'https://vk.ru/al_widget_poll.php?poll_id={pollId}{&app}',
    aliases: ['{scheme}://{host}/al_widget_poll.php?poll_id={pollId}{&app}'],
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { ampersandEntity: true },
}

export const vk = /* @__PURE__ */ defineTable(embeds, embedOptions)
