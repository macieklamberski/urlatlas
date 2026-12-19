import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// The API takes a program's numeric id, which only a legacy `?programid=` page gives.
const icons = iconRows([
  {
    key: 'program',
    main: '{scheme}://api.sr.se/api/v2/programs/{programId}?format=json',
    isBuildOnly: true,
    pointers: ['/program/programimage'],
  },
])

export const sverigesRadio = defineIconUrls(icons)
