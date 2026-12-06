import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The bare domain answers 302 onto `www`. The retired `tube` host no longer resolves, and its
// numeric ids still name materials: the materials API answers for them under their new id, and the
// material page answers 301 onto it.
const embedHosts = { exact: ['www.geogebra.org', 'geogebra.org', 'tube.geogebra.org'] }

// The share dialog frames a material on `/material/iframe/id/{id}`. `width` and `height` set the
// size the applet is laid out at before it is scaled into the frame, and the applet lays out at
// 800 by 600 without them, so they decide what the frame shows. The material page, the Classic
// app, the retired `simple` and `show` routes and both short hosts name the same material. The
// frame reads its options as `/{name}/{value}` pairs in any order. The share dialog writes display
// options as more pairs behind the size, and some writers sort the pairs by name, which puts
// `height` before `width`. The main URL drops every other pair, and a size with no other half.
const embeds = embedRows([
  {
    key: 'material',
    main: 'https://www.geogebra.org/material/iframe/id/{materialId}/width/{width}/height/{height}',
    aliases: [
      '{scheme}://{host}/material/iframe/id/{materialId}/width/{width}/height/{height}',
      '{scheme}://{host}/material/iframe/id/{materialId}/width/{width}/height/{height}{/tail*}',
      '{scheme}://{host}/material/iframe/id/{materialId}/height/{height}/width/{width}',
      '{scheme}://{host}/material/iframe/id/{materialId}{/before*}/height/{height}/width/{width}',
      '{scheme}://{host}/material/iframe/id/{materialId}/height/{height}{/between*}/width/{width}',
      '{scheme}://{host}/material/iframe/id/{materialId}{/before*}/height/{height}{/between*}/width/{width}',
    ],
    page: 'https://www.geogebra.org/m/{materialId}',
  },
  {
    key: 'material',
    main: 'https://www.geogebra.org/material/iframe/id/{materialId}',
    aliases: [
      '{scheme}://{host}/material/iframe/id/{materialId}',
      '{scheme}://{host}/material/iframe/id/{materialId}{/tail*}',
      '{scheme}://{host}/material/simple/id/{materialId}',
      '{scheme}://{host}/material/show/id/{materialId}',
      '{scheme}://{host}/m/{materialId}',
      '{scheme}://{host}/classic/{materialId}',
      'https://ggbm.at/{materialId}',
      'http://ggbtu.be/e{materialId}',
    ],
    page: 'https://www.geogebra.org/m/{materialId}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true },
}

export const geogebra = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
