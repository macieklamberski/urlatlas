import { describe, expect, it } from 'bun:test'
import { sverigesRadio } from './sverigesRadio.js'

describe('sverigesRadio', () => {
  it('should build the API URL of a program', () => {
    const value = { programId: '406' }
    const expected = 'https://api.sr.se/api/v2/programs/406?format=json'

    expect(sverigesRadio.buildUrl('program', value)).toBe(expected)
  })

  it('should give the image pointer of a program', () => {
    const value = { programId: '406' }
    const expected = ['/program/programimage']
    const entry = sverigesRadio.getIconEntry('program', value)

    expect(entry?.pointers).toEqual(expected)
  })

  it('should build the API URL of a program from a legacy page', () => {
    const value = { programId: '406' }
    const expected = 'https://api.sr.se/api/v2/programs/406?format=json'

    expect(sverigesRadio.buildUrl('legacy-program', value)).toBe(expected)
  })

  it('should build the image of the owner of a program-format feed', () => {
    const value = { programId: '406' }
    const expected = 'https://api.sr.se/api/v2/programs/406?format=json'

    expect(sverigesRadio.buildUrl('program-format', value)).toBe(expected)
  })
})
