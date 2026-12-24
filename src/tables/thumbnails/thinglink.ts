import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { digitsRegex } from '../../utils/urls.js'

// `cdn.thinglink.me` redirects most scenes at or above this id to a shared missing-thumbnail png.
const posterIdCeiling = 1200000000000000000n

const isPosterScene = (sceneId: string): boolean => {
  return digitsRegex.test(sceneId) && BigInt(sceneId) < posterIdCeiling
}

const thumbnails = urlRows([
  {
    key: 'scene',
    main: '{scheme}://cdn.thinglink.me/api/image/{sceneId}/1024/10/scaletowidth',
    checks: { sceneId: isPosterScene },
  },
])

export const thinglink = defineTable(thumbnails)
