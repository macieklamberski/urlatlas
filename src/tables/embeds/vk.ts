import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex, signedDigitsRegex } from '../../utils/urls.js'

// `vkontakte.ru` answers 301 onto `vk.ru` on the same path, and `vk.com` serves the same players
// and widgets. `vkvideo.ru` serves the players and sends a widget to a login page.
const embedHosts = { exact: ['vk.com', 'vk.ru', 'vkontakte.ru', 'vkvideo.ru'] }

// An owner id is digits, negative for a community, and splits a page path from its video id.
const checks = { oid: signedDigitsRegex, id: digitsRegex }

// The player keeps the hash that unlocks a privately shared video and the start position. The
// retired `video_embed` refuses framing and serves no player, and a video's page plays on the
// player with the same ids. A video opened over a list of videos is named in `z`, before the list
// it came from. The post, playlist, podcast and poll widgets are the frames `openapi.js` fills a
// widget's div with. A post answers an error page without its hash, and a poll made under an app
// without that app's id.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://vk.ru/video_ext.php?oid={oid}&id={id}{&hash,t}',
    aliases: [
      '{scheme}://{host}/video_ext.php?oid={oid}&id={id}{&hash,t}',
      '{scheme}://{host}/video_embed?oid={oid}&id={id}{&hash,t}',
      '{scheme}://{host}/video{oid}_{id}{?t}',
    ],
    page: {
      main: 'https://vkvideo.ru/video{oid}_{id}',
      aliases: [
        '{scheme}://{host}/video?z=video{oid}_{id}',
        '{scheme}://{host}/video?z=video{oid}_{id}%2F{list}',
        '{scheme}://{host}/videos{owner}?z=video{oid}_{id}',
        '{scheme}://{host}/videos{owner}?z=video{oid}_{id}%2F{list}',
      ],
    },
  },
  {
    key: 'clip',
    main: 'https://vk.ru/clip_ext.php?oid={oid}&id={id}{&hash,t}',
    aliases: ['{scheme}://{host}/clip_ext.php?oid={oid}&id={id}{&hash,t}'],
    page: { main: 'https://vkvideo.ru/clip{oid}_{id}' },
  },
  {
    key: 'post',
    main: 'https://vk.ru/widget_post.php?owner_id={ownerId}&post_id={postId}&hash={hash}',
    aliases: ['{scheme}://{host}/widget_post.php?owner_id={ownerId}&post_id={postId}&hash={hash}'],
    page: { main: 'https://vk.ru/wall{ownerId}_{postId}' },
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

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { ampersandEntity: true },
}

export const vk = defineEmbedUrls(embeds, embedOptions)
