import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { figma } from './figma.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://embed.figma.com/file/UBVMSTz7mhvYogjfdeKcIB/Red_System_Color-0725?embed-host=share',
    'file',
    { kind: 'file', key: 'UBVMSTz7mhvYogjfdeKcIB', name: 'Red_System_Color-0725' },
  ],
  [
    'https://embed.figma.com/proto/LBH1O9AxQLxp0ixZBd1Pxk/Untitled?node-id=4-144&page-id=0:1&embed-host=share',
    'file',
    {
      kind: 'proto',
      key: 'LBH1O9AxQLxp0ixZBd1Pxk',
      name: 'Untitled',
      'node-id': '4-144',
      'page-id': '0:1',
    },
  ],
  [
    'https://embed.figma.com/proto/zMOWWSHAvmHWuk5UqiOchl/Kelpwatch.org?node-id=1-754&starting-point-node-id=1:754&embed-host=share',
    'file',
    {
      kind: 'proto',
      key: 'zMOWWSHAvmHWuk5UqiOchl',
      name: 'Kelpwatch.org',
      'node-id': '1-754',
      'starting-point-node-id': '1:754',
    },
  ],
  [
    'https://embed.figma.com/proto/zMOWWSHAvmHWuk5UqiOchl/Kelpwatch.org?node-id=1-754&version-id=2215931418&embed-host=share',
    'file',
    {
      kind: 'proto',
      key: 'zMOWWSHAvmHWuk5UqiOchl',
      name: 'Kelpwatch.org',
      'node-id': '1-754',
      'version-id': '2215931418',
    },
  ],
  [
    'https://embed.figma.com/file/UBVMSTz7mhvYogjfdeKcIB/Red_System_Color-0725?embed-host=oembed',
    'file',
    {
      kind: 'file',
      key: 'UBVMSTz7mhvYogjfdeKcIB',
      name: 'Red_System_Color-0725',
      embedHost: 'oembed',
    },
  ],
  [
    'https://embed.figma.com/board/0txckPBPI1OqFNEa9VaKLP/TacTik',
    'file',
    { kind: 'board', key: '0txckPBPI1OqFNEa9VaKLP', name: 'TacTik' },
  ],
  [
    'https://www.figma.com/deck/0txckPBPI1OqFNEa9VaKLP/TacTik?node-id=1-540',
    'file',
    {
      scheme: 'https',
      host: 'www.figma.com',
      kind: 'deck',
      key: '0txckPBPI1OqFNEa9VaKLP',
      name: 'TacTik',
      'node-id': '1-540',
    },
  ],
  [
    'https://embed.figma.com/make/UBVMSTz7mhvYogjfdeKcIB/Red_System_Color-0725?embed-host=share',
    'file',
    { kind: 'make', key: 'UBVMSTz7mhvYogjfdeKcIB', name: 'Red_System_Color-0725' },
  ],
  [
    'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Ffigma.com%2Ffile%2FUBVMSTz7mhvYogjfdeKcIB%2FRed_System_Color-0725',
    'file',
    {
      scheme: 'https',
      host: 'www.figma.com',
      embedHost: 'share',
      fileOrigin: 'https://figma.com',
      kind: 'file',
      key: 'UBVMSTz7mhvYogjfdeKcIB',
      name: 'Red_System_Color-0725',
    },
  ],
  [
    'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FlGZklLSlFA2yjPxmcyykud%2FKarwaan%3Ftype%3Ddesign%26node-id%3D1-2318',
    'file',
    {
      scheme: 'https',
      host: 'www.figma.com',
      embedHost: 'share',
      fileOrigin: 'https://www.figma.com',
      kind: 'proto',
      key: 'lGZklLSlFA2yjPxmcyykud',
      name: 'Karwaan',
      type: 'design',
      'node-id': '1-2318',
    },
  ],
  [
    'https://www.figma.com/embed?embed_host=oembed&url=https://www.figma.com/file/dU9A1ZzvtHiirRTBxtADnC/Lighting-Beetle-Figma-Fun?node-id=1:217',
    'file',
    {
      scheme: 'https',
      host: 'www.figma.com',
      embedHost: 'oembed',
      fileOrigin: 'https://www.figma.com',
      kind: 'file',
      key: 'dU9A1ZzvtHiirRTBxtADnC',
      name: 'Lighting-Beetle-Figma-Fun',
      'node-id': '1:217',
    },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://figma.com/file/UBVMSTz7mhvYogjfdeKcIB/Red_System_Color-0725',
    'file',
    {
      scheme: 'https',
      host: 'figma.com',
      kind: 'file',
      key: 'UBVMSTz7mhvYogjfdeKcIB',
      name: 'Red_System_Color-0725',
    },
  ],
  [
    'https://embed.figma.com/file/UBVMSTz7mhvYogjfdeKcIB/Red_System_Color-0725?node-id=0:2&amp;embed-host=share',
    'file',
    {
      kind: 'file',
      key: 'UBVMSTz7mhvYogjfdeKcIB',
      name: 'Red_System_Color-0725',
      'node-id': '0:2',
    },
  ],
  [
    'https://figma.com/embed?url=https%3A%2F%2Ffigma.com%2Ffile%2FUBVMSTz7mhvYogjfdeKcIB%2FRed_System_Color-0725&amp;embed_host=share',
    'file',
    {
      scheme: 'https',
      host: 'figma.com',
      embedHost: 'share',
      fileOrigin: 'https://figma.com',
      kind: 'file',
      key: 'UBVMSTz7mhvYogjfdeKcIB',
      name: 'Red_System_Color-0725',
    },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.figma.com/',
  'https://www.figma.com/file/UBVMSTz7mhvYogjfdeKcIB',
  'https://embed.figma.com/file/red-system-color/Red_System_Color-0725?embed-host=share',
  'https://www.figma.com/community/file/1234567890123456789',
  'https://www.figma.com/file/UBVMSTz7mhvYogjfdeKcIB/branch/JvVb9pNRkXYZ12abcdEFgh/Red',
  'https://help.figma.com/hc/articles/360039827134',
  'https://www.figma.com/embed?embed_host=share',
  'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fevil.test%2Ffile%2FUBVMSTz7mhvYogjfdeKcIB%2FRed_System_Color-0725',
  'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fhelp.figma.com%2Fhc%2Farticles%2F360039827134',
  'https://evil.test/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Ffile%2FUBVMSTz7mhvYogjfdeKcIB%2FRed_System_Color-0725',
  'https://www.figma.com.evil.test/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Ffile%2FUBVMSTz7mhvYogjfdeKcIB%2FRed_System_Color-0725',
  // A node id escaped twice, and a page URL's query in an order no row writes.
  'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Ffile%2FUBVMSTz7mhvYogjfdeKcIB%2FRed_System_Color-0725%3Fnode-id%3D0%253A2',
  'https://www.figma.com/embed?embed_host=share&amp;url=https%3A%2F%2Fwww.figma.com%2Fproto%2FLBH1O9AxQLxp0ixZBd1Pxk%2FUntitled%3Fpage-id%3D0%253A1%26type%3Ddesign%26node-id%3D4-144%26viewport%3D899%252C596%252C0.21%26t%3DpevRWzyXC3YRDvuj-1%26scaling%3Dcontain%26mode%3Ddesign',
  'https://evil.test/file/UBVMSTz7mhvYogjfdeKcIB/Red_System_Color-0725',
  'https://embed.figma.com.evil.test/file/UBVMSTz7mhvYogjfdeKcIB/Red_System_Color-0725',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://embed.figma.com/proto/LBH1O9AxQLxp0ixZBd1Pxk/Untitled?node-id=4-144&page-id=0:1&embed-host=share',
    'https://embed.figma.com/proto/LBH1O9AxQLxp0ixZBd1Pxk/Untitled?embed-host=share&node-id=4-144&page-id=0:1',
  ],
  [
    'https://embed.figma.com/file/UBVMSTz7mhvYogjfdeKcIB/Red_System_Color-0725?embed-host=oembed&page-selector=1&theme=light',
    'https://embed.figma.com/file/UBVMSTz7mhvYogjfdeKcIB/Red_System_Color-0725?embed-host=share',
  ],
  [
    'https://embed.figma.com/board/0txckPBPI1OqFNEa9VaKLP/TacTik',
    'https://embed.figma.com/board/0txckPBPI1OqFNEa9VaKLP/TacTik?embed-host=share',
  ],
  [
    'https://www.figma.com/proto/lGZklLSlFA2yjPxmcyykud/Karwaan?type=design&node-id=1-2318&scaling=contain',
    'https://embed.figma.com/proto/lGZklLSlFA2yjPxmcyykud/Karwaan?embed-host=share&node-id=1-2318',
  ],
  [
    'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FlGZklLSlFA2yjPxmcyykud%2FKarwaan%3Ftype%3Ddesign%26node-id%3D1-2318',
    'https://embed.figma.com/proto/lGZklLSlFA2yjPxmcyykud/Karwaan?embed-host=share&node-id=1-2318',
  ],
  [
    'https://www.figma.com/embed?embed_host=oembed&url=https://www.figma.com/file/dU9A1ZzvtHiirRTBxtADnC/Lighting-Beetle-Figma-Fun?node-id=1:217',
    'https://embed.figma.com/file/dU9A1ZzvtHiirRTBxtADnC/Lighting-Beetle-Figma-Fun?embed-host=share&node-id=1:217',
  ],
  [
    'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Ffigma.com%2Ffile%2FUBVMSTz7mhvYogjfdeKcIB%2FRed_System_Color-0725',
    'https://embed.figma.com/file/UBVMSTz7mhvYogjfdeKcIB/Red_System_Color-0725?embed-host=share',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'http://figma.com/design/UBVMSTz7mhvYogjfdeKcIB/Red_System_Color-0725?node-id=0-2',
    'https://embed.figma.com/design/UBVMSTz7mhvYogjfdeKcIB/Red_System_Color-0725?embed-host=share&node-id=0-2',
  ],
]

describe('figma', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(figma, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(figma.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(figma, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(figma, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(figma, [value, expected], true)
    })
  })
})
