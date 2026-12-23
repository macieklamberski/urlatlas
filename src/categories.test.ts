import { describe, expect, it } from 'bun:test'
import type { UrlRow, UrlValues } from 'urlmason'
import * as audios from './exports/audios.js'
import * as embeds from './exports/embeds.js'
import * as files from './exports/files.js'
import * as icons from './exports/icons.js'
import * as images from './exports/images.js'
import * as thumbnails from './exports/thumbnails.js'
import * as videos from './exports/videos.js'
import * as platforms from './platforms.js'
import { defineTable } from './utils/tables.js'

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
  'smartframe images': ['image'],
  'substack videos': ['video'],
  'substack audios': ['audio'],
  'wechat audios': ['voice'],
  'dropbox files': ['file'],
}

// Values a row only reads, as a Flickr video's quality, which no embed carries.
const readOnlyNames: Record<string, Array<string>> = {
  'dailymotion thumbnails': ['size'],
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

const feedTables: Record<string, RowTable | undefined> = Object.fromEntries(
  Object.entries(platforms).map(([name, platform]) => [name, platform.feeds]),
)

// An icon table one ID spans across several platforms, as a Hatena ID on Bookmark, Antenna,
// Fotolife and Blog, keys its rows like any of their tables.
const sharedPlatforms: Record<string, Array<string>> = {
  hatena: ['hatenaAntenna', 'hatenaBookmark', 'hatenaFotolife', 'hatenablog'],
}

const getReferenceRows = (name: string): Array<UrlRow> => {
  return (sharedPlatforms[name] ?? [name]).flatMap((platform) => {
    return [embedTables[platform], pageTables[platform], feedTables[platform]].flatMap((table) => {
      return table?.rows ?? []
    })
  })
}

// A deprecated name of a table, as `hatenaBookmark`, is checked under the table's own name.
const iconCases: Array<[name: string, table: RowTable]> = Object.entries(icons).filter(
  ([, table], index, entries) => entries.findIndex(([, other]) => other === table) === index,
)

// Keys of a platform with no pages table, as a Gravatar avatar, which no page row names.
const unpagedKeys: Record<string, Array<string>> = {
  gravatar: ['user'],
  x: ['profile'],
}

// Values a row takes from a page's markup, as a Product Hunt logo's id, which no page URL carries.
const markupNames: Record<string, Array<string>> = {
  producthunt: ['logoUuid'],
}

// Values a build hook writes from another value, as an Apple storefront from a page's locale.
const hookNames: Record<string, Array<string>> = {
  applePodcasts: ['country'],
  microblog: ['username'],
}

// The key of an image whose URL does not say which entity it pictures, as a Reddit image of a
// subreddit or a user.
const imageKey = 'image'

const isRowFilled = (name: string, row: UrlRow, keyRows: Array<UrlRow>): boolean => {
  const names = getPlaceholderNames(row.main).filter((placeholder) => {
    const otherNames = [...(markupNames[name] ?? []), ...(hookNames[name] ?? [])]

    return !['scheme', 'host', 'base', ...otherNames].includes(placeholder)
  })

  return keyRows.some((keyRow) => {
    const keyNames = getRowNames(keyRow)

    return names.every((placeholder) => keyNames.includes(placeholder))
  })
}

// An icon's key is the entity a platform's pages, feeds or embeds already name, and a row that only
// builds, as a JSON URL, takes its values from one row of that key. A row that reads an image on
// the platform's CDN holds the image's own values.
describe('icons', () => {
  it.each(iconCases)('should key the %s icons like its pages table', (name, table) => {
    const referenceRows = getReferenceRows(name)
    const getKeyRows = (row: UrlRow) => {
      return referenceRows.filter((referenceRow) => referenceRow.key === row.key)
    }
    const isKnownKey = (row: UrlRow) => {
      if (row.key === imageKey) {
        return !row.isBuildOnly
      }

      return unpagedKeys[name]?.includes(row.key) || getKeyRows(row).length > 0
    }
    const unknownKeyRows = table.rows.filter((row) => !isKnownKey(row))
    const strayRows = table.rows.filter((row) => {
      return row.isBuildOnly && !isRowFilled(name, row, getKeyRows(row))
    })

    expect(table.rows.length).toBeGreaterThan(0)
    expect(unknownKeyRows).toHaveLength(0)
    expect(strayRows).toHaveLength(0)
  })
})
