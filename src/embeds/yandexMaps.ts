import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { getBrandDomainCheck } from '../utils/urls.js'

// Each country host serves the same widget in its own language, as `yandex.com` in English, so a
// frame keeps the host it names.
const hosts = { exact: [getBrandDomainCheck('yandex')] }

// A Constructor map is `um=constructor:{id}`. The widget shows no map for the prefix in capitals,
// so the main URL writes it in lowercase. The same `um` also carries `mymaps:` maps, which no row
// reads. The Constructor's frame writes
// `source=constructor`, the share dialog's frame `source=mapframe`, and the widget opens the same
// map with either or none. The script on `api-maps.yandex.ru` names no country host and loads the
// widget from `yandex.ru`. A short link answers 301 to a position
// the server resolves, on the widget, the maps page and the retired `api-maps.yandex.ru/frame/`
// route alike. A coordinate frame opens where its query says, and an organisation by its `oid`.
// The `yandex.ru` rows repeat the spellings of the rows of any host below them, so a `yandex.ru`
// URL reads by them first. The script's older `sid={id}` frames the widget with
// `um=constructor:{id}`, and a script naming both reads its `um`.
const embeds = embedRows([
  {
    key: 'map',
    main: 'https://yandex.ru/map-widget/v1/?um=constructor:{id}&source=constructor{&ll,z,l,lang}',
    aliases: [
      'https://yandex.ru/map-widget/v1/?um=constructor:{id}&source={source}{&ll,z,l,lang}',
      'https://yandex.ru/map-widget/v1/?um=constructor:{id}{&ll,z,l,lang}',
      'https://api-maps.yandex.ru/services/constructor/1.0/js/?um=constructor:{id}{&lang}',
      'https://api-maps.yandex.ru/services/constructor/1.0/js/?sid={id}{&lang}',
    ],
  },
  {
    key: 'map',
    main: '{scheme}://{host}/map-widget/v1/?um=constructor:{id}&source=constructor{&ll,z,l,lang}',
    aliases: [
      '{scheme}://{host}/map-widget/v1/?um=constructor:{id}&source={source}{&ll,z,l,lang}',
      '{scheme}://{host}/map-widget/v1/?um=constructor:{id}{&ll,z,l,lang}',
    ],
  },
  {
    key: 'shortLink',
    main: 'https://yandex.ru/map-widget/v1/-/{code}',
    aliases: ['https://yandex.ru/maps/-/{code}', 'https://api-maps.yandex.ru/frame/v1/-/{code}'],
    page: 'https://yandex.ru/maps/-/{code}',
  },
  {
    key: 'shortLink',
    main: '{scheme}://{host}/map-widget/v1/-/{code}',
    aliases: ['{scheme}://{host}/maps/-/{code}'],
    page: 'https://{host}/maps/-/{code}',
  },
  {
    key: 'view',
    main: '{scheme}://{host}/map-widget/v1/?ll={ll}{&z,l,mode,oid,ol,text,lang}',
  },
])

// A map keeps no parameter its rows do not name.
const embedOptions = {
  hosts,
  isQueryKept: false,
  lenient: { ampersandEntity: true, hostWww: true, textCase: true, trailingSlash: true },
}

export const yandexMaps = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
