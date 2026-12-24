import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { issuu } from './issuu.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://e.issuu.com/embed.html?u=thebeastmag&d=the_beast_-_july_2026',
    'document',
    { publisher: 'thebeastmag', document: 'the_beast_-_july_2026' },
  ],
  [
    'https://e.issuu.com/embed.html?u=basilikimetatroulou&d=xyz_9_1_final&p=1',
    'document',
    { publisher: 'basilikimetatroulou', document: 'xyz_9_1_final', p: '1' },
  ],
  [
    'https://e.issuu.com/anonymous-embed.html?u=ecosistemaurbano&d=180309-idea_hermosillo',
    'document',
    { publisher: 'ecosistemaurbano', document: '180309-idea_hermosillo' },
  ],
  [
    'https://issuu.com/thebeastmag/docs/the_beast_-_july_2026',
    'document',
    { publisher: 'thebeastmag', document: 'the_beast_-_july_2026' },
  ],
  [
    'https://issuu.com/thebeastmag/docs/the_beast_-_july_2026/12',
    'document',
    { publisher: 'thebeastmag', document: 'the_beast_-_july_2026', p: '12' },
  ],
  [
    'https://issuu.com/basilikimetatroulou/docs/xyz_9_1_final/s/12345',
    'document',
    { publisher: 'basilikimetatroulou', document: 'xyz_9_1_final', story: '12345' },
  ],
  [
    'https://issuu.com/swissgolf.ch/docs/swiss_golf_02-26_de',
    'document',
    { publisher: 'swissgolf.ch', document: 'swiss_golf_02-26_de' },
  ],
  [
    'http://static.issuu.com/webembed/viewers/style1/v1/IssuuViewer.swf?username=kopcheto&docName=budilnikxxiivek2_2010&pageNumber=4',
    'document',
    {
      style: 'style1',
      version: 'v1',
      viewer: 'IssuuViewer.swf',
      publisher: 'kopcheto',
      document: 'budilnikxxiivek2_2010',
      p: '4',
    },
  ],
  [
    'http://static.issuu.com/webembed/viewers/style1/v1/IssuuViewer.swf?documentUsername=uppercaseyyc&documentName=issue6',
    'document',
    {
      style: 'style1',
      version: 'v1',
      viewer: 'IssuuViewer.swf',
      publisher: 'uppercaseyyc',
      document: 'issue6',
    },
  ],
  ['https://e.issuu.com/embed.html#1016421/47623369', 'config', { configId: '1016421/47623369' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.issuu.com/thebeastmag/docs/the_beast_-_july_2026/',
    'document',
    { publisher: 'thebeastmag', document: 'the_beast_-_july_2026' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://e.issuu.com/embed.html',
  'https://e.issuu.com/embed.html?d=paisaje_transversal',
  'https://issuu.com/basilikimetatroulou',
  'https://issuu.com/basilikimetatroulou/stacks/abc',
  'https://issuu.com/thebeastmag/DOCS/the_beast_-_july_2026',
  'https://static.issuu.com/webembed/viewers/style1/v2/IssuuReader.swf',
  'https://static.issuu.com/widgets/shelf/index.html?u=ecosistemaurbano',
  'https://evil.test/ecosistemaurbano/docs/paisaje_transversal',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://e.issuu.com/embed.html?backgroundColor=%23ffffff&u=ecosistemaurbano&d=paisaje_transversal&hideIssuuLogo=true',
    'https://e.issuu.com/embed.html?u=ecosistemaurbano&d=paisaje_transversal',
  ],
  [
    'https://e.issuu.com/embed.html?d=the_beast_-_july_2026&u=thebeastmag',
    'https://e.issuu.com/embed.html?u=thebeastmag&d=the_beast_-_july_2026',
  ],
  [
    'https://e.issuu.com/anonymous-embed.html?u=ecosistemaurbano&d=180309-idea_hermosillo',
    'https://e.issuu.com/embed.html?u=ecosistemaurbano&d=180309-idea_hermosillo',
  ],
  [
    'https://issuu.com/thebeastmag/docs/the_beast_-_july_2026/12',
    'https://e.issuu.com/embed.html?u=thebeastmag&d=the_beast_-_july_2026&p=12',
  ],
  [
    'https://issuu.com/basilikimetatroulou/docs/xyz_9_1_final/s/12345',
    'https://e.issuu.com/embed.html?u=basilikimetatroulou&d=xyz_9_1_final',
  ],
  [
    'http://static.issuu.com/webembed/viewers/style1/v1/IssuuViewer.swf?mode=embed&showFlipBtn=true&pageNumber=4&documentId=100220001505-897e84d3e21746c6ab48365e90842fd8&docName=budilnikxxiivek2_2010&username=kopcheto',
    'https://e.issuu.com/embed.html?u=kopcheto&d=budilnikxxiivek2_2010&p=4',
  ],
  [
    'http://static.issuu.com/webembed/viewers/style1/v1/IssuuViewer.swf?mode=embed&documentId=100628200840-d0bf016690554bf68c34ce4ee86a96c0&documentUsername=uppercaseyyc&documentName=issue6&backgroundColor=FFFFFF',
    'https://e.issuu.com/embed.html?u=uppercaseyyc&d=issue6',
  ],
  [
    'https://e.issuu.com/embed.html#1016421/67761615',
    'https://e.issuu.com/embed.html#1016421/67761615',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://e.issuu.com/embed.html?u=ecosistemaurbano&d=paisaje_transversal',
    'https://issuu.com/ecosistemaurbano/docs/paisaje_transversal',
  ],
]

describe('issuu', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(issuu, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(issuu.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(issuu, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(issuu.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(issuu, [value, key, params], true)
    })
  })
})
