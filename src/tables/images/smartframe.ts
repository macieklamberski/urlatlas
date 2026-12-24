import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// A picture is a webp, 400 pixels wide, on the thumbs host, which SmartFrame's viewer shows when it
// cannot run.
const images = urlRows([
  {
    key: 'image',
    main: '{scheme}://thumbs.smartframe.io/{customerId}/{imageId}.webp',
  },
])

const options = {
  isQueryKept: false,
}

export const smartframe = defineTable(images, options)
