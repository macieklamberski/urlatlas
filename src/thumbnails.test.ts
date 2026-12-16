import { describe, expect, it } from 'bun:test'
import type { UrlRow } from 'urlmason'
import * as embeds from './embeds.js'
import * as thumbnails from './thumbnails.js'

type RowTable = {
  rows: Array<UrlRow>
}

const placeholderRegex = /\{[+#./;?&]?([^}]+)\}/g
const modifierRegex = /\*$|:\d+$/

const getPlaceholderNames = (template: string): Array<string> => {
  const names: Array<string> = []

  for (const match of template.matchAll(placeholderRegex)) {
    for (const name of match[1].split(',')) {
      names.push(name.replace(modifierRegex, ''))
    }
  }

  return names
}

const getKeyNames = (table: RowTable, key: string): Array<string> => {
  const names: Array<string> = []

  for (const row of table.rows) {
    if (row.key !== key) {
      continue
    }

    for (const template of [row.main, ...(row.aliases ?? [])]) {
      names.push(...getPlaceholderNames(template))
    }
  }

  return names
}

const embedTables: Record<string, RowTable> = embeds
const thumbnailTables: Array<[string, RowTable]> = Object.entries(thumbnails)

// A thumbnail row reads the values its item's embed reads, so a caller builds one from the other.
describe('thumbnails', () => {
  it.each(thumbnailTables)('should key %s like its embeds table', (name, table) => {
    const embedTable = embedTables[name]

    expect(embedTable).toBeDefined()
    expect(table.rows.length).toBeGreaterThan(0)

    for (const row of table.rows) {
      const embedNames = getKeyNames(embedTable, row.key)

      expect(embedTable.rows.map((embedRow) => embedRow.key)).toContain(row.key)

      // A row's scheme comes from the table's default, so no embed row has to give it.
      const names = getPlaceholderNames(row.main).filter((name) => name !== 'scheme')

      expect(embedNames).toEqual(expect.arrayContaining(names))
    }
  })
})
