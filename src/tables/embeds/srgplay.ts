import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The business unit after `urn:` picks the unit's own host. The player answers 404 for a urn in
// capitals.
const srfUrnRegex = /^urn:srf:.+$/
const rtsUrnRegex = /^urn:rts:.+$/
const rsiUrnRegex = /^urn:rsi:.+$/
const rtrUrnRegex = /^urn:rtr:.+$/

const checks = {
  srfUrn: srfUrnRegex,
  rtsUrn: rtsUrnRegex,
  rsiUrn: rsiUrnRegex,
  rtrUrn: rtrUrnRegex,
}

// Each unit's player is `www.{host}/play/embed?urn=`. The shared player on `tp.srgssr.ch` answers
// 301 onto it from any route words after the unit, or none. A video's page names the same urn, as
// does the popup player by the id after `urn:{unit}:video:`. SRF's retired per-show player answers
// 404, and its ids play on the current one. So do the ids of SF's Flash player and video portal on
// `sf.tv`, which no longer resolves, and whose Flash player glues its options on with `&`. A video
// urn is read by the rows that write `urn:{unit}:video:` themselves, so the popup player's id
// builds the same main URL. A video id does not say its unit, so a build writes SRF's player
// unless it selects the unit's variant.
const embeds = embedRows([
  {
    key: 'video',
    variant: 'srf',
    main: 'https://www.srf.ch/play/embed?urn=urn:srf:video:{id}{&startTime}',
    aliases: [
      'https://tp.srgssr.ch/p/{unit}/{route}?urn=urn:srf:video:{id}{&startTime}',
      'https://tp.srgssr.ch/p/{unit}{/tail*}?urn=urn:srf:video:{id}{&startTime}',
      'https://tp.srgssr.ch/p/{unit}?urn=urn:srf:video:{id}{&startTime}',
      'https://www.srf.ch/play/tv/{show}/video/{slug}?urn=urn:srf:video:{id}{&startTime}',
      'https://www.srf.ch/play/tv/popupvideoplayer?id={id}{&startTime}',
      'https://www.srf.ch/player/tv/{show}/videoembed/{slug}?id={id}{&startTime}',
      'https://www.sf.tv/videoplayer/embed/{id}',
      'https://www.sf.tv/videoplayer/embed/{id}&{settings}',
      'https://videoportal.sf.tv/video?id={id}',
    ],
    page: { main: 'https://www.srf.ch/play/tv/-/video/-?urn=urn:srf:video:{id}' },
  },
  {
    key: 'video',
    variant: 'rts',
    main: 'https://www.rts.ch/play/embed?urn=urn:rts:video:{id}{&startTime}',
    aliases: [
      'https://tp.srgssr.ch/p/{unit}/{route}?urn=urn:rts:video:{id}{&startTime}',
      'https://tp.srgssr.ch/p/{unit}{/tail*}?urn=urn:rts:video:{id}{&startTime}',
      'https://tp.srgssr.ch/p/{unit}?urn=urn:rts:video:{id}{&startTime}',
      'https://www.rts.ch/play/tv/{show}/video/{slug}?urn=urn:rts:video:{id}{&startTime}',
      'https://www.rts.ch/play/tv/popupvideoplayer?id={id}{&startTime}',
    ],
    page: { main: 'https://www.rts.ch/play/tv/-/video/-?urn=urn:rts:video:{id}' },
  },
  {
    key: 'video',
    variant: 'rsi',
    main: 'https://www.rsi.ch/play/embed?urn=urn:rsi:video:{id}{&startTime}',
    aliases: [
      'https://tp.srgssr.ch/p/{unit}/{route}?urn=urn:rsi:video:{id}{&startTime}',
      'https://tp.srgssr.ch/p/{unit}{/tail*}?urn=urn:rsi:video:{id}{&startTime}',
      'https://tp.srgssr.ch/p/{unit}?urn=urn:rsi:video:{id}{&startTime}',
      'https://www.rsi.ch/play/tv/{show}/video/{slug}?urn=urn:rsi:video:{id}{&startTime}',
      'https://www.rsi.ch/play/tv/popupvideoplayer?id={id}{&startTime}',
    ],
    page: { main: 'https://www.rsi.ch/play/tv/-/video/-?urn=urn:rsi:video:{id}' },
  },
  {
    key: 'video',
    variant: 'rtr',
    main: 'https://www.rtr.ch/play/embed?urn=urn:rtr:video:{id}{&startTime}',
    aliases: [
      'https://tp.srgssr.ch/p/{unit}/{route}?urn=urn:rtr:video:{id}{&startTime}',
      'https://tp.srgssr.ch/p/{unit}{/tail*}?urn=urn:rtr:video:{id}{&startTime}',
      'https://tp.srgssr.ch/p/{unit}?urn=urn:rtr:video:{id}{&startTime}',
      'https://www.rtr.ch/play/tv/{show}/video/{slug}?urn=urn:rtr:video:{id}{&startTime}',
      'https://www.rtr.ch/play/tv/popupvideoplayer?id={id}{&startTime}',
    ],
    page: { main: 'https://www.rtr.ch/play/tv/-/video/-?urn=urn:rtr:video:{id}' },
  },
  {
    key: 'media',
    main: 'https://www.srf.ch/play/embed?urn={srfUrn}{&startTime}',
    aliases: [
      'https://tp.srgssr.ch/p/{unit}/{route}?urn={srfUrn}{&startTime}',
      'https://tp.srgssr.ch/p/{unit}{/tail*}?urn={srfUrn}{&startTime}',
      'https://tp.srgssr.ch/p/{unit}?urn={srfUrn}{&startTime}',
      'https://www.srf.ch/play/tv/{show}/video/{slug}?urn={srfUrn}{&startTime}',
    ],
  },
  {
    key: 'media',
    main: 'https://www.rts.ch/play/embed?urn={rtsUrn}{&startTime}',
    aliases: [
      'https://tp.srgssr.ch/p/{unit}/{route}?urn={rtsUrn}{&startTime}',
      'https://tp.srgssr.ch/p/{unit}{/tail*}?urn={rtsUrn}{&startTime}',
      'https://tp.srgssr.ch/p/{unit}?urn={rtsUrn}{&startTime}',
      'https://www.rts.ch/play/tv/{show}/video/{slug}?urn={rtsUrn}{&startTime}',
    ],
  },
  {
    key: 'media',
    main: 'https://www.rsi.ch/play/embed?urn={rsiUrn}{&startTime}',
    aliases: [
      'https://tp.srgssr.ch/p/{unit}/{route}?urn={rsiUrn}{&startTime}',
      'https://tp.srgssr.ch/p/{unit}{/tail*}?urn={rsiUrn}{&startTime}',
      'https://tp.srgssr.ch/p/{unit}?urn={rsiUrn}{&startTime}',
      'https://www.rsi.ch/play/tv/{show}/video/{slug}?urn={rsiUrn}{&startTime}',
    ],
  },
  {
    key: 'media',
    main: 'https://www.rtr.ch/play/embed?urn={rtrUrn}{&startTime}',
    aliases: [
      'https://tp.srgssr.ch/p/{unit}/{route}?urn={rtrUrn}{&startTime}',
      'https://tp.srgssr.ch/p/{unit}{/tail*}?urn={rtrUrn}{&startTime}',
      'https://tp.srgssr.ch/p/{unit}?urn={rtrUrn}{&startTime}',
      'https://www.rtr.ch/play/tv/{show}/video/{slug}?urn={rtrUrn}{&startTime}',
    ],
  },
  // RTS's short code answers 301 onto its player by a urn only the server knows. TSR's retired
  // host answers 404, and its codes, under `/embed/` and the Flash player's `/v/embed/`, play on
  // RTS's.
  {
    key: 'shortLink',
    main: 'https://www.rts.ch/embed/{code}',
    aliases: ['https://www.tsr.ch/embed/{code}', 'https://www.tsr.ch/v/embed/{code}'],
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const srgplay = defineEmbedUrls(embeds, embedOptions)
