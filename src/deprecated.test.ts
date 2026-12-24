import { describe, expect, it } from 'bun:test'
import * as deprecated from './deprecated.js'
import { hatena } from './tables/icons/hatena.js'

const newNames: Record<string, unknown> = {
  hatenaBookmark: hatena,
}

const deprecatedExports: Record<string, unknown> = { ...deprecated }
const newNameEntries: Array<[string, unknown]> = Object.entries(newNames)
const deprecatedNames = Object.keys(deprecatedExports)

describe('deprecated', () => {
  it.each(newNameEntries)('should keep %s equal to its new name', (name, expected) => {
    expect(deprecatedExports[name]).toBe(expected)
  })

  it.each(deprecatedNames)('should list the new name of %s', (name) => {
    expect(newNames).toHaveProperty(name)
  })
})
