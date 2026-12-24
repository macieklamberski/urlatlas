import { describe, expect, it } from 'bun:test'
import type { AudioCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { wikimedia } from './wikimedia.js'

const audioCases: Array<AudioCase> = [
  [
    'https://commons.wikimedia.org/wiki/Special:FilePath/Song.ogg',
    'file',
    { scheme: 'https', host: 'commons.wikimedia.org', name: 'Song.ogg' },
  ],
  [
    'https://commons.wikimedia.org/wiki/File:Deutsch_2628j.mp3',
    'file',
    {
      scheme: 'https',
      host: 'commons.wikimedia.org',
      namespace: 'File',
      name: 'Deutsch_2628j.mp3',
    },
  ],
  [
    'https://de.wikipedia.org/w/index.php?title=Datei:Song.ogg',
    'file',
    { scheme: 'https', host: 'de.wikipedia.org', namespace: 'Datei', name: 'Song.ogg' },
  ],
]

const refusedAudioValues: Array<string> = [
  'https://commons.wikimedia.org/wiki/File:NIH_robotic_exoskeleton.webm',
  'https://commons.wikimedia.org/wiki/Special:FilePath/Example.jpg',
  'https://commons.wikimedia.org/wiki/Main_Page',
]

const audioMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://commons.wikimedia.org/wiki/File:Song.ogg#Licensing',
    'https://commons.wikimedia.org/wiki/Special:FilePath/Song.ogg',
  ],
]

// A wiki's file route is read on any host.
const options = { isAnyHost: true }

describe('wikimedia', () => {
  it.each(audioCases)('should read %s as the %s audio', (value, key, params) => {
    expectRead(wikimedia, [value, key, params], false, options)
  })

  it.each(refusedAudioValues)('should return undefined for %s', (value) => {
    expect(wikimedia.readUrl(value, options)).toBeUndefined()
  })

  it.each(audioMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expect(wikimedia.getMainUrl(value, options)).toBe(expected)
  })

  it('should build the file of an audio file', () => {
    const values = {
      host: 'commons.wikimedia.org',
      name: 'Song.ogg',
    }
    const expected = 'https://commons.wikimedia.org/wiki/Special:FilePath/Song.ogg'

    expect(wikimedia.buildUrl('file', values)).toBe(expected)
  })
})
