import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { br } from './br.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://www.br.de/mediathek/embed/av:5dc03b7808e85c001af059a0',
    'video',
    { id: 'av:5dc03b7808e85c001af059a0' },
  ],
  [
    'https://www.br.de/mediathek/embed/kampf-ums-wasserloch-sind-wir-der-hitze-gewachsen-av:5d3a1510906784001320f781',
    'video',
    {
      slug: 'kampf-ums-wasserloch-sind-wir-der-hitze-gewachsen',
      id: 'av:5d3a1510906784001320f781',
    },
  ],
  [
    'https://www.br.de/mediathek/embed/av%3A5dc03b7808e85c001af059a0',
    'video',
    { id: 'av:5dc03b7808e85c001af059a0' },
  ],
  [
    'https://www.br.de/mediathek/embed/av:6929a0fc6be9690008c09f76/extra',
    'video',
    { id: 'av:6929a0fc6be9690008c09f76' },
  ],
  [
    'https://www.br.de/mediathek/video/die-seele-der-geige-av:5c8fb6d18c81ef001a5ea10a',
    'video',
    { slug: 'die-seele-der-geige', id: 'av:5c8fb6d18c81ef001a5ea10a' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://br.de/mediathek/embed/av:5d2cb1e4ca9c9700134580d2',
    'video',
    { id: 'av:5d2cb1e4ca9c9700134580d2' },
  ],
  [
    'https://www.br.de/mediathek/embed/av:5dc03b7808e85c001af059a0/',
    'video',
    { id: 'av:5dc03b7808e85c001af059a0' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.br.de/mediathek/embed/kampf-ums-wasserloch',
  'https://www.br.de/mediathek/embed/AV:5DC03B7808E85C001AF059A0',
  'https://www.br.de/mediathek/embed/av:5dc0%2Fabc',
  'https://www.br.de/MEDIATHEK/EMBED/av:5dc03b7808e85c001af059a0',
  'https://www.br.de/foo/embed/av:5dc03b7808e85c001af059a0',
  'https://www.br.de/mediathek/embed/kampf-ums-wasserloch/extra',
  'https://www.br.de/mediathek/podcast/embed?episode=1365100',
  'https://evil.test/mediathek/embed/av:5dc03b7808e85c001af059a0',
  'https://br.de.evil.test/mediathek/embed/av:5dc03b7808e85c001af059a0',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.br.de/mediathek/video/30-jahre-angela-merkel-herlinde-koelbl-und-ihr-fotoprojekt-av:619eb65c92bb3200072837ef?fbclid=IwAR0',
    'https://www.br.de/mediathek/embed/av:619eb65c92bb3200072837ef',
  ],
  [
    'https://www.br.de/mediathek/embed/kampf-ums-wasserloch-sind-wir-der-hitze-gewachsen-av:5d3a1510906784001320f781',
    'https://www.br.de/mediathek/embed/av:5d3a1510906784001320f781',
  ],
  [
    'https://www.br.de/mediathek/embed/av:5dc03b7808e85c001af059a0?autoplay=true&muted=false',
    'https://www.br.de/mediathek/embed/av:5dc03b7808e85c001af059a0',
  ],
  [
    'https://www.br.de/mediathek/embed/av%3A5dc03b7808e85c001af059a0',
    'https://www.br.de/mediathek/embed/av:5dc03b7808e85c001af059a0',
  ],
  [
    'https://www.br.de/mediathek/embed/av:6929a0fc6be9690008c09f76/extra',
    'https://www.br.de/mediathek/embed/av:6929a0fc6be9690008c09f76',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'http://br.de/mediathek/embed/av:5d2cb1e4ca9c9700134580d2',
    'https://www.br.de/mediathek/embed/av:5d2cb1e4ca9c9700134580d2',
  ],
]

describe('br', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(br, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(br.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(br, [value, expected], false)
  })

  it('should build the player of a media token', () => {
    const value = { id: 'av:5dc03b7808e85c001af059a0' }
    const expected = 'https://www.br.de/mediathek/embed/av:5dc03b7808e85c001af059a0'

    expect(br.buildUrl('video', value)).toBe(expected)
  })

  it.todo('should read the retired video page as the player', () => {
    // `/mediathek/video/{slug}-av:{id}` answers 301 onto the ARD Mediathek home page, and its
    // token plays on the player. It enters once real content carrying it is counted.
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(br, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(br, [value, expected], true)
    })
  })
})
