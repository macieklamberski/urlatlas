import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { scratch } from './scratch.js'

const embedCases: Array<EmbedCase> = [
  ['https://scratch.mit.edu/projects/1308798589/embed', 'project', { id: '1308798589' }],
  [
    'https://scratch.mit.edu/projects/embed/10107550/',
    'project',
    { scheme: 'https', host: 'scratch.mit.edu', id: '10107550' },
  ],
  [
    'http://alpha.scratch.mit.edu/projects/embed/10007053/',
    'project',
    { scheme: 'http', host: 'alpha.scratch.mit.edu', id: '10007053' },
  ],
  [
    'https://scratch.mit.edu/projects/1308798589/editor',
    'project',
    { scheme: 'https', host: 'scratch.mit.edu', id: '1308798589' },
  ],
  [
    'https://scratch.mit.edu/projects/1308798589/fullscreen',
    'project',
    { scheme: 'https', host: 'scratch.mit.edu', id: '1308798589' },
  ],
  [
    'https://scratch.mit.edu/projects/1308798589/',
    'project',
    { scheme: 'https', host: 'scratch.mit.edu', id: '1308798589' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://scratch.mit.edu/projects/1308798589/embed/', 'project', { id: '1308798589' }],
  [
    'https://scratch.mit.edu/projects/1308798589',
    'project',
    { scheme: 'https', host: 'scratch.mit.edu', id: '1308798589' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://scratch.mit.edu/studios/115786700/embed',
  'https://scratch.mit.edu/x/projects/1/embed',
  'https://scratch.mit.edu/projects/1/embed/extra',
  'https://scratch.mit.edu/PROJECTS/1308798589/EMBED',
  'https://www.scratch.mit.edu/projects/1308798589/embed',
  'https://assets.scratch.mit.edu/projects/1308798589/embed',
  'https://evil.test/projects/1/embed',
  'https://scratch.mit.edu.evil.test/projects/1/embed',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://scratch.mit.edu/projects/embed/10107550/?autostart=false',
    'https://scratch.mit.edu/projects/10107550/embed',
  ],
  [
    'http://alpha.scratch.mit.edu/projects/embed/10007053/?auto_start=0',
    'https://scratch.mit.edu/projects/10007053/embed',
  ],
  [
    'https://scratch.mit.edu/projects/1308798589/editor',
    'https://scratch.mit.edu/projects/1308798589/embed',
  ],
  [
    'https://scratch.mit.edu/projects/1308798589/',
    'https://scratch.mit.edu/projects/1308798589/embed',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://scratch.mit.edu/projects/embed/10107550',
    'https://scratch.mit.edu/projects/10107550/embed',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://scratch.mit.edu/projects/1308798589/embed',
    'https://scratch.mit.edu/projects/1308798589/',
  ],
  [
    'http://alpha.scratch.mit.edu/projects/embed/10007053/',
    'https://scratch.mit.edu/projects/10007053/',
  ],
]

describe('scratch', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(scratch, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(scratch.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(scratch, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(scratch.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(scratch, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(scratch, [value, expected], true)
    })
  })
})
