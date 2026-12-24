import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { jsfiddle } from './jsfiddle.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://jsfiddle.net/josedvq/kjfgpm8u/2/embed/html,css,result/dark/',
    'fiddle',
    { fiddle: ['josedvq', 'kjfgpm8u', '2'], panels: 'html,css,result', theme: 'dark' },
  ],
  [
    'https://jsfiddle.net/learnwithnakamura/qg0dvu2o/embed/html/dark/',
    'fiddle',
    { fiddle: ['learnwithnakamura', 'qg0dvu2o'], panels: 'html', theme: 'dark' },
  ],
  [
    'https://jsfiddle.net/uyd59Lbx/embed/result,html/',
    'fiddle',
    { fiddle: ['uyd59Lbx'], panels: 'result,html' },
  ],
  [
    'https://jsfiddle.net/y0gh6cad/2/embed/result/',
    'fiddle',
    { fiddle: ['y0gh6cad', '2'], panels: 'result' },
  ],
  [
    'https://jsfiddle.net/josedvq/kjfgpm8u/2/embed/',
    'fiddle',
    { fiddle: ['josedvq', 'kjfgpm8u', '2'] },
  ],
  [
    'https://jsfiddle.net/kjfgpm8u/2/embedded/html,css,result/dark/?username=josedvq',
    'fiddle',
    { fiddle: ['kjfgpm8u', '2'], panels: 'html,css,result', theme: 'dark' },
  ],
  [
    'https://jsfiddle.net/josedvq/kjfgpm8u/2/embedded/',
    'fiddle',
    { fiddle: ['josedvq', 'kjfgpm8u', '2'] },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://jsfiddle.net/josedvq/kjfgpm8u/2/embed',
    'fiddle',
    { fiddle: ['josedvq', 'kjfgpm8u', '2'] },
  ],
  [
    'https://www.jsfiddle.net/josedvq/kjfgpm8u/2/embedded/',
    'fiddle',
    { fiddle: ['josedvq', 'kjfgpm8u', '2'] },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://jsfiddle.net/js/embed.js',
  'https://jsfiddle.net/embed/',
  'https://jsfiddle.net/josedvq/kjfgpm8u/2/',
  'https://evil.test/a/b/embed/?x=jsfiddle.net/',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://jsfiddle.net/josedvq/kjfgpm8u/2/embed/html,css,result/dark/',
    'https://jsfiddle.net/josedvq/kjfgpm8u/2/embedded/',
  ],
  ['https://jsfiddle.net/uyd59Lbx/embed/result,html/', 'https://jsfiddle.net/uyd59Lbx/embedded/'],
  ['https://jsfiddle.net/y0gh6cad/2/embed/result/', 'https://jsfiddle.net/y0gh6cad/2/embedded/'],
  [
    'https://jsfiddle.net/kjfgpm8u/2/embedded/html,css,result/dark/?username=josedvq',
    'https://jsfiddle.net/kjfgpm8u/2/embedded/',
  ],
  [
    'http://jsfiddle.net/josedvq/kjfgpm8u/2/embed/',
    'https://jsfiddle.net/josedvq/kjfgpm8u/2/embedded/',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.jsfiddle.net/josedvq/kjfgpm8u/2/embedded/',
    'https://jsfiddle.net/josedvq/kjfgpm8u/2/embedded/',
  ],
]

describe('jsfiddle', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(jsfiddle, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(jsfiddle.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(jsfiddle, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(jsfiddle, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(jsfiddle, [value, expected], true)
    })
  })
})
