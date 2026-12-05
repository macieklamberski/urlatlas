import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { getBrandDomainCheck } from '../utils/urls.js'

// Each country host serves the same widget in its own language, as `yandex.com` in English, so a
// frame keeps the host it names.
const hosts = { exact: [getBrandDomainCheck('yandex')] }

// A Constructor map is `um=constructor:{id}`, and the prefix is read in lowercase only. The same
// `um` also carries `mymaps:` maps.
const checks = { um: /^constructor:.+$/ }

// The Constructor's frame writes `source=constructor`, the share dialog's frame `source=mapframe`,
// and the widget opens the same map with either or none. The script on `api-maps.yandex.ru` names
// no country host and loads the widget from `yandex.ru`. A short link answers 301 to a position
// the server resolves, on the widget, the maps page and the retired `api-maps.yandex.ru/frame/`
// route alike. A coordinate frame opens where its query says, and an organisation by its `oid`.
// The `yandex.ru` rows repeat the spellings of the rows above them, since a `yandex.ru` URL is read
// by them first.
const embeds = pageRows([
  {
    key: 'map',
    main: '{scheme}://{host}/map-widget/v1/?um={um}&source=constructor{&ll,z,l,lang}',
    aliases: [
      '{scheme}://{host}/map-widget/v1/?um={um}&source={source}{&ll,z,l,lang}',
      '{scheme}://{host}/map-widget/v1/?um={um}{&ll,z,l,lang}',
    ],
  },
  {
    key: 'map',
    main: 'https://yandex.ru/map-widget/v1/?um={um}&source=constructor{&ll,z,l,lang}',
    aliases: [
      'https://yandex.ru/map-widget/v1/?um={um}&source={source}{&ll,z,l,lang}',
      'https://yandex.ru/map-widget/v1/?um={um}{&ll,z,l,lang}',
      'https://api-maps.yandex.ru/services/constructor/1.0/js/?um={um}{&lang}',
    ],
  },
  {
    key: 'shortLink',
    main: '{scheme}://{host}/map-widget/v1/-/{code}',
    aliases: ['{scheme}://{host}/maps/-/{code}'],
  },
  {
    key: 'shortLink',
    main: 'https://yandex.ru/map-widget/v1/-/{code}',
    aliases: ['https://yandex.ru/maps/-/{code}', 'https://api-maps.yandex.ru/frame/v1/-/{code}'],
  },
  {
    key: 'view',
    main: '{scheme}://{host}/map-widget/v1/?ll={ll}{&z,l,mode,oid,ol,text,lang}',
  },
])

// A map keeps no parameter its rows do not name.
const embedOptions = {
  hosts,
  checks,
  isQueryKept: false,
  lenient: { ampersandEntity: true, hostWww: true, textCase: true, trailingSlash: true },
}

export const yandexMaps = /* @__PURE__ */ defineTable(embeds, embedOptions)
