import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { ardmediathek } from './ardmediathek.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://www.ardmediathek.de/embed/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc',
    'video',
    { id: 'Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc' },
  ],
  [
    'https://www.ardmediathek.de/embed/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc?startTime=831.00',
    'video',
    { id: 'Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc', startTime: '831.00' },
  ],
  [
    'https://www.ardmediathek.de/ard/embed/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc',
    'video',
    { channel: 'ard', id: 'Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc' },
  ],
  [
    'https://www.ardmediathek.de/swr/player/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc',
    'video',
    { channel: 'swr', id: 'Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc' },
  ],
  [
    'https://www.ardmediathek.de/ard/player/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc/die-toten-hosen',
    'video',
    { channel: 'ard', id: 'Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc', slug: 'die-toten-hosen' },
  ],
  [
    'https://www.ardmediathek.de/video/die-toten-hosen-das-letzte-album/die-toten-hosen-das-letzte-album/swr/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc',
    'video',
    {
      show: 'die-toten-hosen-das-letzte-album',
      title: 'die-toten-hosen-das-letzte-album',
      channel: 'swr',
      id: 'Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc',
    },
  ],
  [
    'https://www.ardmediathek.de/video/NjVmZWU0NjQtYTE1Mi00NjBkLTk5ODAtZmIwYmE5NDAwYjU4',
    'video',
    { id: 'NjVmZWU0NjQtYTE1Mi00NjBkLTk5ODAtZmIwYmE5NDAwYjU4' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.ardmediathek.de/embed/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc/',
    'video',
    { id: 'Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc' },
  ],
  [
    'https://www.ardmediathek.de/EMBED/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc',
    'video',
    { id: 'Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc' },
  ],
  [
    'https://ardmediathek.de/embed/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc',
    'video',
    { id: 'Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.ardmediathek.de/embed/',
  'https://www.ardmediathek.de/embed/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc/section',
  'https://www.ardmediathek.de/x/ard/embed/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc',
  'https://evil.test/embed/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc',
  'https://ardmediathek.de.evil.test/embed/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.ardmediathek.de/embed/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc?isChildContent',
    'https://www.ardmediathek.de/embed/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc',
  ],
  [
    'https://www.ardmediathek.de/embed/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc?startTime=831.00',
    'https://www.ardmediathek.de/embed/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc?startTime=831.00',
  ],
  [
    'https://www.ardmediathek.de/ard/embed/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc',
    'https://www.ardmediathek.de/embed/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc',
  ],
  [
    'https://www.ardmediathek.de/ard/player/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc/die-toten-hosen',
    'https://www.ardmediathek.de/embed/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc',
  ],
  [
    'https://www.ardmediathek.de/video/die-toten-hosen-das-letzte-album/die-toten-hosen-das-letzte-album/swr/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc',
    'https://www.ardmediathek.de/embed/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc',
  ],
  [
    'https://www.ardmediathek.de/video/Y3JpZDovL3N3ci5kZS9h-ZXgv_bzIzMjIwOTc',
    'https://www.ardmediathek.de/embed/Y3JpZDovL3N3ci5kZS9h-ZXgv_bzIzMjIwOTc',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://ardmediathek.de/embed/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc/',
    'https://www.ardmediathek.de/embed/Y3JpZDovL3N3ci5kZS9hZXgvbzIzMjIwOTc',
  ],
]

describe('ardmediathek', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(ardmediathek, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(ardmediathek.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(ardmediathek, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(ardmediathek, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(ardmediathek, [value, expected], true)
    })
  })
})
