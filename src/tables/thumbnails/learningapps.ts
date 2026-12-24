import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { digitsRegex } from '../../utils/urls.js'

// Only a numeric id has an icon: the route answers 404 for an alphanumeric one.
const thumbnails = urlRows([
  {
    key: 'exercise',
    main: '{scheme}://learningapps.org/appicons/1/{id}.png',
    checks: { id: digitsRegex },
  },
])

export const learningapps = defineTable(thumbnails)
