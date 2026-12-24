import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The apex answers 301 onto `www`, and `secure-embed.rtve.es` serves the same player. So does
// `www.irtve.es`, the older asset domain the Flash player was served from.
const embedHosts = { exact: ['www.rtve.es', 'secure-embed.rtve.es', 'www.irtve.es'] }

// The FLVPlayer's `config` names the audio player's settings file, the same file on every audio.
const audioConfigUrl = 'http://www.rtve.es/swf/data/rtve_config_audio_embed.xml'

const isAudioConfig = (value: string): boolean => {
  return value === audioConfigUrl
}

const checks = { config: isAudioConfig }

// Audio and video are two id spaces with one grammar. The short pages `/v/{id}/` and `/a/{id}/`
// and the retired `/alacarta/` pages answer 301 onto the item's page under `/play/`. The retired
// Flash players named the item as `{id}_{locale}_videos` or `_audios`, in the v2 player's
// `assetID` or path, and the FLVPlayer named an audio in its `nielsen` beacon beside the audio
// config. The route words answer 404 in capitals, and a path without its trailing slash answers
// 308 onto the slash.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://www.rtve.es/drmn/embed/video/{id}/',
    aliases: [
      '{scheme}://{host}/drmn/embed/video/{id}/',
      '{scheme}://{host}/v/{id}/',
      '{scheme}://{host}/play/videos/{program}/{slug}/{id}/',
      '{scheme}://{host}/alacarta/videos/{program}/{slug}/{id}/',
      '{scheme}://{host}/swf/v2/embed/{asset}/RTVEPlayer.swf?assetID={id}_{locale}_videos',
      '{scheme}://{host}/swf/v2/RTVEPlayer.swf?assetID={id}_{locale}_videos',
      '{scheme}://{host}/swf/v2/embed/{id}_{locale}_videos/RTVEPlayer.swf',
    ],
    page: { main: 'https://www.rtve.es/v/{id}/' },
  },
  {
    key: 'audio',
    main: 'https://www.rtve.es/drmn/embed/audio/{id}/',
    aliases: [
      '{scheme}://{host}/drmn/embed/audio/{id}/',
      '{scheme}://{host}/a/{id}/',
      '{scheme}://{host}/play/audios/{program}/{slug}/{id}/',
      '{scheme}://{host}/swf/v2/embed/{asset}/RTVEPlayer.swf?assetID={id}_{locale}_audios',
      '{scheme}://{host}/swf/v2/RTVEPlayer.swf?assetID={id}_{locale}_audios',
      '{scheme}://{host}/swf/v2/embed/{id}_{locale}_audios/RTVEPlayer.swf',
      '{scheme}://{host}/swf/FLVPlayer.swf?nielsen=assetID::{id},title::{title}&config={config}',
    ],
    page: { main: 'https://www.rtve.es/a/{id}/' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const rtve = defineEmbedUrls(embeds, embedOptions)
