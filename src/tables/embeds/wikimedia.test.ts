import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { wikimedia } from './wikimedia.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://commons.wikimedia.org/wiki/File:Example.webm?embedplayer=yes',
    'file',
    { host: 'commons.wikimedia.org', name: 'Example.webm' },
  ],
  [
    'https://commons.wikimedia.org/wiki/File:Example.webm',
    'file',
    { scheme: 'https', host: 'commons.wikimedia.org', namespace: 'File', name: 'Example.webm' },
  ],
  [
    'https://commons.wikimedia.org/wiki/File:NIH_robotic_exoskeleton.webm?embedplayer=true',
    'file',
    {
      scheme: 'https',
      host: 'commons.wikimedia.org',
      namespace: 'File',
      name: 'NIH_robotic_exoskeleton.webm',
    },
  ],
  [
    'https://commons.wikimedia.org/w/index.php?title=File:Clip.webm',
    'file',
    { scheme: 'https', host: 'commons.wikimedia.org', namespace: 'File', name: 'Clip.webm' },
  ],
  [
    'https://commons.wikimedia.org/w/index.php?title=File%3AAda_%C3%A9.webm',
    'file',
    { scheme: 'https', host: 'commons.wikimedia.org', namespace: 'File', name: 'Ada_é.webm' },
  ],
  [
    'https://de.wikipedia.org/wiki/Datei:Example.webm?embedplayer=yes',
    'file',
    { scheme: 'https', host: 'de.wikipedia.org', namespace: 'Datei', name: 'Example.webm' },
  ],
  [
    'https://wiki.example.org/wiki/File:Song.ogg',
    'file',
    { scheme: 'https', host: 'wiki.example.org', namespace: 'File', name: 'Song.ogg' },
  ],
  [
    'https://commons.wikimedia.org/wiki/File:Deutsch_2628j.mp3?embedplayer=yes',
    'file',
    { host: 'commons.wikimedia.org', name: 'Deutsch_2628j.mp3' },
  ],
  [
    'https://commons.wikimedia.org/wiki/File:VILO_Radom.mpg?embedplayer=yes',
    'file',
    { host: 'commons.wikimedia.org', name: 'VILO_Radom.mpg' },
  ],
  [
    'https://commons.wikimedia.org/wiki/File:Example.WEBM',
    'file',
    { scheme: 'https', host: 'commons.wikimedia.org', namespace: 'File', name: 'Example.WEBM' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://commons.wikimedia.org/wiki/File:Example.webm?embedplayer=yes&amp;uselang=de&amp;utm_source=feed',
    'file',
    { host: 'commons.wikimedia.org', name: 'Example.webm', uselang: 'de' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://en.wikipedia.org/wiki/Correlation_does_not_imply_causation',
  'https://en.wikipedia.org/wiki/Help:Contents',
  'https://upload.wikimedia.org/wikipedia/commons/e/e3/Ada.webm',
  'https://commons.wikimedia.org/wiki/File:a%2Fb.webm',
  'https://commons.wikimedia.org/wiki/File:Example.jpg?embedplayer=yes',
  'https://commons.wikimedia.org/wiki/File:Example.svg',
  'https://commons.wikimedia.org/wiki/File:Example.pdf',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://commons.wikimedia.org/wiki/File:Wikipedians_speak_-_Konkani_Wikipedian_Frania_Pereira.webm',
    'https://commons.wikimedia.org/wiki/File:Wikipedians_speak_-_Konkani_Wikipedian_Frania_Pereira.webm?embedplayer=yes',
  ],
  [
    'https://commons.wikimedia.org/w/index.php?lang=en&title=File:Clip.webm',
    'https://commons.wikimedia.org/wiki/File:Clip.webm?embedplayer=yes',
  ],
  [
    'https://de.wikipedia.org/wiki/Datei:Example.webm?embedplayer=yes',
    'https://de.wikipedia.org/wiki/File:Example.webm?embedplayer=yes',
  ],
  [
    'https://commons.wikimedia.org/wiki/File:NIH_robotic_exoskeleton.webm?embedplayer=true&uselang=fr',
    'https://commons.wikimedia.org/wiki/File:NIH_robotic_exoskeleton.webm?embedplayer=yes&uselang=fr',
  ],
  [
    'http://commons.wikimedia.org/wiki/File:Example.webm?embedplayer=yes',
    'https://commons.wikimedia.org/wiki/File:Example.webm?embedplayer=yes',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://commons.wikimedia.org/wiki/File:Example.webm?embedplayer=yes&uselang=de',
    'https://commons.wikimedia.org/wiki/File:Example.webm',
  ],
]

describe('wikimedia', () => {
  const options = { isAnyHost: true }

  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(wikimedia, [value, key, params], false, options)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(wikimedia.readUrl(value, options)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should build %s as its embed', (value, expected) => {
    const read = wikimedia.readUrl(value, options)

    expect(read && wikimedia.buildUrl(read.key, read.values)).toBe(expected)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(wikimedia.getPageUrl(value, options)).toBe(expected)
  })

  it('should not read a file page off any host', () => {
    const value = 'https://commons.wikimedia.org/wiki/File:Example.webm'

    expect(wikimedia.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(wikimedia, [value, key, params], true, options)
    })
  })
})
