import { describe, expect, it } from 'bun:test'
import type { UrlRow, UrlValues } from 'urlmason'
import * as audios from './audios.js'
import * as embeds from './embeds.js'
import * as files from './files.js'
import * as images from './images.js'
import * as platforms from './platforms.js'
import * as thumbnails from './thumbnails.js'
import { defineTable } from './utils/tables.js'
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

const getRowNames = (row: UrlRow): Array<string> => {
  return [row.main, ...(row.aliases ?? [])].flatMap(getPlaceholderNames)
}

type CategoryCase = [label: string, name: string, table: RowTable]

const embedTables: Record<string, RowTable> = embeds

// A host with no embeds table keys its files like its pages, as a GitHub file like its blob page.
const pageTables: Record<string, RowTable> = Object.fromEntries(
  Object.entries(platforms).map(([name, platform]) => [name, platform.pages]),
)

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
  ...getCategoryCases('files', files),
]

// Keys of an item with no embed and no page row, as an Imgflip meme image or a Dropbox file.
const unembeddedKeys: Record<string, Array<string>> = {
  'imgflip images': ['image'],
  'dropbox files': ['file'],
}

// Values a row only reads, as a Flickr video's quality, which no embed carries.
const readOnlyNames: Record<string, Array<string>> = {
  'flickr videos': ['quality'],
}

const sampleValues: UrlValues = {
  scheme: 'https',
  host: 'commons.wikimedia.org',
}

// Each row of a key takes its values from one embed row of the key, and the values of an embed row
// build the key, so a caller builds one from the other.
describe('categories', () => {
  it.each(categoryCases)(
    'should key the %s like its embeds or pages table',
    (label, name, table) => {
      const embedTable = embedTables[name] ?? pageTables[name]

      expect(table.rows.length).toBeGreaterThan(0)

      // Built on made-up values, which the table's own checks need not take.
      const uncheckedTable = defineTable(table.rows.map((row) => ({ ...row, checks: undefined })))

      for (const key of new Set(table.rows.map((row) => row.key))) {
        if (unembeddedKeys[label]?.includes(key)) {
          continue
        }

        const embedRows = (embedTable?.rows ?? []).filter((embedRow) => embedRow.key === key)
        const readOnly = readOnlyNames[label] ?? []
        const strayRows = table.rows.filter((row) => {
          // A row's scheme comes from the table's default, so no embed row has to give it.
          const names = getPlaceholderNames(row.main).filter((name) => {
            return name !== 'scheme' && !readOnly.includes(name)
          })

          return (
            row.key === key &&
            !embedRows.some((embedRow) => {
              const embedNames = getRowNames(embedRow)

              return names.every((name) => embedNames.includes(name))
            })
          )
        })
        const builtUrls = embedRows.map((embedRow) => {
          const values = Object.fromEntries(getRowNames(embedRow).map((name) => [name, '42']))

          return uncheckedTable.buildUrl(key, { ...values, ...sampleValues })
        })

        expect(embedRows.length).toBeGreaterThan(0)
        expect(strayRows).toHaveLength(0)
        expect(builtUrls.some(Boolean)).toBe(true)
      }
    },
  )
})
