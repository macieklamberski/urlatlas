import { describe, expect, it } from 'bun:test'
import type { UrlRow } from 'urlmason'
import * as embeds from './embeds.js'
import * as images from './images.js'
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
]

// Keys of an item with a page and no embed, as an Imgflip meme image.
const unembeddedKeys: Record<string, Array<string>> = {
  'imgflip images': ['image'],
}

// A row reads the values its item's embed reads, so a caller builds one from the other.
describe('categories', () => {
  it.each(categoryCases)('should key the %s like its embeds table', (label, name, table) => {
    const embedTable = embedTables[name]

    expect(embedTable).toBeDefined()
    expect(table.rows.length).toBeGreaterThan(0)

    for (const row of table.rows) {
      if (unembeddedKeys[label]?.includes(row.key)) {
        continue
      }

      const embedNames = getKeyNames(embedTable, row.key)

      expect(embedTable.rows.map((embedRow) => embedRow.key)).toContain(row.key)

      // A row's scheme comes from the table's default, so no embed row has to give it.
      const names = getPlaceholderNames(row.main).filter((name) => name !== 'scheme')

      expect(embedNames).toEqual(expect.arrayContaining(names))
    }
  })
})
