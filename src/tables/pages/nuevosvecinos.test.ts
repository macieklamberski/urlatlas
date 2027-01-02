import { describe, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { nuevosvecinos } from './nuevosvecinos.js'

const pageCases: Array<PageCase> = [
  [
    'https://www.nuevosvecinos.com/bsanchinarro/foro',
    'forum',
    { community: 'bsanchinarro', scheme: 'https' },
  ],
  [
    'https://www.nuevosvecinos.com/bsanchinarro',
    'forum',
    { community: 'bsanchinarro', scheme: 'https' },
  ],
  [
    'https://www.nuevosvecinos.com/bsanchinarro/foro/2',
    'forum',
    { community: 'bsanchinarro', scheme: 'https' },
  ],
  [
    'https://www.nuevosvecinos.com/bsanchinarro/rssforo',
    'forum',
    { community: 'bsanchinarro', scheme: 'https' },
  ],
  [
    'https://www.nuevosvecinos.com/bsanchinarro/rssactividad',
    'forum',
    { community: 'bsanchinarro', scheme: 'https' },
  ],
  [
    'https://www.nuevosvecinos.com/bsanchinarro/6144664-',
    'thread',
    { community: 'bsanchinarro', threadId: '6144664', scheme: 'https' },
  ],
  [
    'https://www.nuevosvecinos.com/bsanchinarro/6144664-temporizador-semaforos-de-pulsador',
    'thread',
    {
      community: 'bsanchinarro',
      threadId: '6144664',
      slug: 'temporizador-semaforos-de-pulsador',
      scheme: 'https',
    },
  ],
  [
    'https://www.nuevosvecinos.com/bsanchinarro/mensajerss/6144664',
    'thread',
    { community: 'bsanchinarro', threadId: '6144664', scheme: 'https' },
  ],
  ['https://www.nuevosvecinos.com', 'home', { scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.nuevosvecinos.com/bsanchinarro/RSSForo',
    'forum',
    { community: 'bsanchinarro', scheme: 'https' },
  ],
  [
    'https://www.nuevosvecinos.com/bsanchinarro/foro/',
    'forum',
    { community: 'bsanchinarro', scheme: 'https' },
  ],
  [
    'https://www.nuevosvecinos.com/Bsanchinarro/foro',
    'forum',
    { community: 'bsanchinarro', scheme: 'https' },
  ],
  [
    'https://nuevosvecinos.com/bsanchinarro/foro',
    'forum',
    { community: 'bsanchinarro', scheme: 'https' },
  ],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.nuevosvecinos.com/bsanchinarro/rssforo',
    'https://www.nuevosvecinos.com/bsanchinarro/foro',
  ],
  [
    'https://www.nuevosvecinos.com/bsanchinarro/rssactividad',
    'https://www.nuevosvecinos.com/bsanchinarro/foro',
  ],
  [
    'https://www.nuevosvecinos.com/bsanchinarro/mensajerss/6144664',
    'https://www.nuevosvecinos.com/bsanchinarro/6144664-',
  ],
  [
    'https://www.nuevosvecinos.com/bsanchinarro/6144664-temporizador-semaforos-de-pulsador',
    'https://www.nuevosvecinos.com/bsanchinarro/6144664-',
  ],
  [
    'https://www.nuevosvecinos.com/bsanchinarro/foro/2',
    'https://www.nuevosvecinos.com/bsanchinarro/foro',
  ],
]

describe('nuevosvecinos', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(nuevosvecinos, [value, key, params], false)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(nuevosvecinos, [value, key, params], true)
      })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainUrl(nuevosvecinos, [value, expected], false)
    })
  })
})
