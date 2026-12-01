import { afterAll, beforeAll, describe, expect, it } from 'bun:test'
import { rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  blogspot,
  deviantart,
  feedburner,
  ghost,
  github,
  squarespace,
  youtube,
} from './platforms.js'
import type { Platform } from './types.js'

type Kind = 'feeds' | 'pages' | 'favicons'

type BundleCase = [string, Kind, Platform]

const outDir = join(import.meta.dirname, '../node_modules/.cache/urlatlas-bundle-test')
const kinds: Array<Kind> = ['feeds', 'pages', 'favicons']
// YouTube and Ghost write plain tables, Blogspot a `sites` table, and Squarespace and FeedBurner
// build a table that replaces some methods of another. GitHub writes a plain favicon table, and
// DeviantArt one wrapped in build hooks.
const bundleCases: Array<BundleCase> = [
  ['youtube', 'feeds', youtube],
  ['blogspot', 'feeds', blogspot],
  ['squarespace', 'feeds', squarespace],
  ['ghost', 'pages', ghost],
  ['feedburner', 'pages', feedburner],
  ['github', 'favicons', github],
  ['deviantart', 'favicons', deviantart],
]

// The templates of a platform's other tables that its own table does not also write.
const getOtherTemplates = (platform: Platform, kind: Kind): Array<string> => {
  const ownRows = JSON.stringify(platform[kind]?.rows)
  const otherRows: Array<{ main: string; aliases?: Array<string> }> = kinds
    .filter((otherKind) => otherKind !== kind)
    .flatMap((otherKind) => platform[otherKind]?.rows ?? [])
  const templates = otherRows.flatMap((row) => [row.main, ...(row.aliases ?? [])])

  return templates.filter((template) => !ownRows.includes(JSON.stringify(template)))
}

// A template is looked up as a string literal, since one template can start another, as GitHub's
// page `https://github.com/{owner}` starts its avatar `https://github.com/{owner}.png`.
const isInBundle = (bundle: string, template: string): boolean => {
  return bundle.includes(JSON.stringify(template))
}

// A browser bundle of a consumer that imports one platform from a built entry point.
const bundleImport = async (name: string, entryPoint: string): Promise<string> => {
  const entry = join(outDir, `${name}-${entryPoint}.mjs`)
  const source = `import { ${name} } from './${entryPoint}.mjs'\nconsole.log(${name})\n`

  writeFileSync(entry, source)

  const result = await Bun.build({ entrypoints: [entry], minify: true, target: 'browser' })

  return result.outputs[0].text()
}

// Only the build marks each table call pure, so the bundle is made from the built package.
beforeAll(() => {
  const build = Bun.spawnSync(['bun', 'run', 'build', '--out-dir', outDir])

  if (build.exitCode !== 0) {
    throw new Error(build.stderr.toString())
  }

  writeFileSync(join(outDir, 'package.json'), '{ "type": "module", "sideEffects": false }')
}, 30000)

afterAll(() => {
  rmSync(outDir, { recursive: true, force: true })
})

describe('entry points in a bundle', () => {
  it.each(bundleCases)(
    'should keep every table of %s from the root',
    async (name, kind, platform) => {
      const bundle = await bundleImport(name, 'index')
      const value = getOtherTemplates(platform, kind).filter(
        (template) => !isInBundle(bundle, template),
      )
      const expected: Array<string> = []

      expect(value).toEqual(expected)
    },
  )

  it.each(bundleCases)(
    'should keep only the %s table of urlatlas/%s',
    async (name, kind, platform) => {
      const bundle = await bundleImport(name, kind)
      const value = getOtherTemplates(platform, kind).filter((template) =>
        isInBundle(bundle, template),
      )
      const expected: Array<string> = []

      expect(value).toEqual(expected)
    },
  )
})
