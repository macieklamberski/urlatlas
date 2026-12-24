import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// The API takes a program's numeric id, which a legacy `?programid=` page and the
// `api.sr.se/api/rss/program/` feed give.
const icons = iconRows([
  {
    key: 'program',
    main: '{scheme}://api.sr.se/api/v2/programs/{programId}?format=json',
    isBuildOnly: true,
    pointers: ['/program/programimage'],
  },
  {
    key: 'legacy-program',
    main: '{scheme}://api.sr.se/api/v2/programs/{programId}?format=json',
    isBuildOnly: true,
    pointers: ['/program/programimage'],
  },
  // The owner's feeds show the owner's image.
  {
    key: 'program-format',
    main: '{scheme}://api.sr.se/api/v2/programs/{programId}?format=json',
    isBuildOnly: true,
    pointers: ['/program/programimage'],
  },
])

export const sverigesRadio = defineIconUrls(icons)
