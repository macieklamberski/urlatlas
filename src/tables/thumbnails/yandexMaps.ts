import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// The constructor renders a map from its id alone, with no key, and answers 302 to the static
// map. It answers 400 unless both dimensions are stated, and again above 650 by 450.
const thumbnails = urlRows([
  {
    key: 'map',
    main: '{scheme}://api-maps.yandex.ru/services/constructor/1.0/static/?um=constructor:{id}&width=650&height=400',
  },
])

export const yandexMaps = defineTable(thumbnails)
