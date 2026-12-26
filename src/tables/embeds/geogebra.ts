import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The bare domain answers 302 onto `www`. The retired `tube` host no longer resolves, and its
// numeric ids still name materials: the materials API answers for them under their new id, and the
// material page answers 301 onto it.
const embedHosts = { exact: ['www.geogebra.org', 'geogebra.org', 'tube.geogebra.org'] }

// The apps read these words in the id's place as the view to open, as `/classic/3d`.
const materialIdRegex =
  /^(?!(?:3d|calculator|cas|geometry|graphing|probability|spreadsheet|whiteboard)$)[^/]+$/i

const checks = { materialId: materialIdRegex }

// The calculator opens a material of any app by its id. The older share frame,
// `/material/iframe/id/{id}` with its size and display options as `/{name}/{value}` pairs behind
// the id, answers 410. The scientific, probability and spreadsheet routes read no id.
const embeds = embedRows([
  {
    key: 'material',
    main: 'https://www.geogebra.org/calculator/{materialId}?embed',
    aliases: [
      '{scheme}://{host}/m/{materialId}',
      'https://ggbm.at/{materialId}',
      'http://ggbtu.be/e{materialId}',
    ],
    // An alias of the main URL refuses `?embed=true`, since the main URL writes a bare `embed`, and
    // an alias of the page reads it. `isOwnHost` knows only the hosts of the main URL's aliases.
    page: {
      main: 'https://www.geogebra.org/m/{materialId}',
      aliases: [
        '{scheme}://{host}/calculator/{materialId}',
        '{scheme}://{host}/classic/{materialId}',
        '{scheme}://{host}/graphing/{materialId}',
        '{scheme}://{host}/geometry/{materialId}',
        '{scheme}://{host}/3d/{materialId}',
        '{scheme}://{host}/cas/{materialId}',
        '{scheme}://{host}/notes/{materialId}',
        '{scheme}://{host}/material/iframe/id/{materialId}{/tail*}',
        '{scheme}://{host}/material/simple/id/{materialId}',
        '{scheme}://{host}/material/show/id/{materialId}',
      ],
    },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true },
}

export const geogebra = defineEmbedUrls(embeds, embedOptions)
