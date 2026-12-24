import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, ImageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { wikimedia } from './wikimedia.js'

const imageCases: Array<ImageCase> = [
  [
    'https://commons.wikimedia.org/wiki/Special:FilePath/Example.jpg',
    'file',
    { scheme: 'https', host: 'commons.wikimedia.org', name: 'Example.jpg' },
  ],
  [
    'https://commons.wikimedia.org/wiki/File:Example.jpg',
    'file',
    { scheme: 'https', host: 'commons.wikimedia.org', namespace: 'File', name: 'Example.jpg' },
  ],
  [
    'https://de.wikipedia.org/w/index.php?title=Datei:Example.svg',
    'file',
    { scheme: 'https', host: 'de.wikipedia.org', namespace: 'Datei', name: 'Example.svg' },
  ],
]

const refusedImageValues: Array<string> = [
  'https://commons.wikimedia.org/wiki/File:NIH_robotic_exoskeleton.webm',
  'https://commons.wikimedia.org/wiki/Special:FilePath/Example.ogg',
  'https://commons.wikimedia.org/wiki/Main_Page',
]

const imageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://commons.wikimedia.org/wiki/File:Example.jpg#Licensing',
    'https://commons.wikimedia.org/wiki/Special:FilePath/Example.jpg',
  ],
  [
    'https://commons.wikimedia.org/wiki/File:Richard_M._Nixon_at_a_campaign_event_-_NARA_-_194690.tif',
    'https://commons.wikimedia.org/wiki/Special:FilePath/Richard_M._Nixon_at_a_campaign_event_-_NARA_-_194690.tif?width=960',
  ],
  [
    'https://commons.wikimedia.org/wiki/Special:FilePath/Richard_M._Nixon_at_a_campaign_event_-_NARA_-_194690.tif',
    'https://commons.wikimedia.org/wiki/Special:FilePath/Richard_M._Nixon_at_a_campaign_event_-_NARA_-_194690.tif?width=960',
  ],
]

// A wiki's file route is read on any host.
const options = { isAnyHost: true }

describe('wikimedia', () => {
  it.each(imageCases)('should read %s as the %s image', (value, key, params) => {
    expectRead(wikimedia, [value, key, params], false, options)
  })

  it.each(refusedImageValues)('should return undefined for %s', (value) => {
    expect(wikimedia.readUrl(value, options)).toBeUndefined()
  })

  it.each(imageMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expect(wikimedia.getMainUrl(value, options)).toBe(expected)
  })

  it('should build the file of an image', () => {
    const values = {
      host: 'commons.wikimedia.org',
      name: 'Example.jpg',
    }
    const expected = 'https://commons.wikimedia.org/wiki/Special:FilePath/Example.jpg'

    expect(wikimedia.buildUrl('file', values)).toBe(expected)
  })

  it('should build a TIFF as its 960-pixel render', () => {
    const values = {
      host: 'commons.wikimedia.org',
      name: 'Richard_M._Nixon_at_a_campaign_event_-_NARA_-_194690.tif',
    }
    const expected =
      'https://commons.wikimedia.org/wiki/Special:FilePath/Richard_M._Nixon_at_a_campaign_event_-_NARA_-_194690.tif?width=960'

    expect(wikimedia.buildUrl('file', values)).toBe(expected)
  })
})
