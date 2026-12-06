import { defineTable as defineUrlTable } from 'urlmason'

// urlmason's table, marked free of side effects so the build marks every table call as pure.
export const defineTable: typeof defineUrlTable = /* #__NO_SIDE_EFFECTS__ */ (rows, options) => {
  return defineUrlTable(rows, options)
}
