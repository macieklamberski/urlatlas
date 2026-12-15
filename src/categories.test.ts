import { describe, expect, it } from 'bun:test'
import type { UrlRow } from 'urlmason'
import * as audios from './audios.js'
import * as embeds from './embeds.js'
import * as images from './images.js'
import * as thumbnails from './thumbnails.js'
import * as videos from './videos.js'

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

type CategoryCase = [label: string, name: string, table: RowTable]

const embedTables: Record<string, RowTable> = embeds

const getCategoryCases = (category: string, tables: Record<string, RowTable>) => {
  return Object.entries(tables).map(([name, table]): CategoryCase => {
    return [`${name} ${category}`, name, table]
  })
}

const categoryCases: Array<CategoryCase> = [
  ...getCategoryCases('thumbnails', thumbnails),
  ...getCategoryCases('images', images),
  ...getCategoryCases('videos', videos),
  ...getCategoryCases('audios', audios),
]

// Keys of an item with a page and no embed, as an Imgflip meme image.
const unembeddedKeys: Record<string, Array<string>> = {
  'imgflip images': ['image'],
}

// Each key has a row the values of its item's embed fill, so a caller builds one from the other. A
// row with a value of its own, as a quality, only reads.
describe('categories', () => {
  it.each(categoryCases)('should key the %s like its embeds table', (label, name, table) => {
    const embedTable = embedTables[name]

    expect(embedTable).toBeDefined()
    expect(table.rows.length).toBeGreaterThan(0)

    for (const key of new Set(table.rows.map((row) => row.key))) {
      if (unembeddedKeys[label]?.includes(key)) {
        continue
      }

      const embedNames = getKeyNames(embedTable, key)
      const builtRows = table.rows.filter((row) => {
        return (
          row.key === key &&
          getPlaceholderNames(row.main).every((placeholder) => embedNames.includes(placeholder))
        )
      })

      expect(embedTable.rows.map((embedRow) => embedRow.key)).toContain(key)
      expect(builtRows.length).toBeGreaterThan(0)
    }
  })
})
