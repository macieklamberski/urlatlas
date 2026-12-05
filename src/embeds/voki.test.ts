import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { voki } from './voki.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://www.voki.com/site/pickup?scid=2981757&chsm=007275daae1363c5599d3bae7e3ab08a',
    'scene',
    { scid: '2981757', chsm: '007275daae1363c5599d3bae7e3ab08a' },
  ],
  [
    'https://www.voki.com/site/pickup?chsm=007275daae1363c5599d3bae7e3ab08a&utm_source=feed&scid=2981757',
    'scene',
    { scid: '2981757', chsm: '007275daae1363c5599d3bae7e3ab08a' },
  ],
  [
    'https://www.voki.com/pickup.php?scid=2981757&chsm=007275daae1363c5599d3bae7e3ab08a',
    'scene',
    { scid: '2981757', chsm: '007275daae1363c5599d3bae7e3ab08a' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.voki.com/Site/Pickup/?scid=2981757&chsm=007275daae1363c5599d3bae7e3ab08a',
    'scene',
    { scid: '2981757', chsm: '007275daae1363c5599d3bae7e3ab08a' },
  ],
  [
    'https://www.voki.com/site/pickup?scid=3208798&amp;chsm=6bc4b935c35a384948fdfa3414d1b80e',
    'scene',
    { scid: '3208798', chsm: '6bc4b935c35a384948fdfa3414d1b80e' },
  ],
  [
    'https://voki.com/site/pickup?scid=2981757&chsm=007275daae1363c5599d3bae7e3ab08a',
    'scene',
    { scid: '2981757', chsm: '007275daae1363c5599d3bae7e3ab08a' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.voki.com/site/pickup?scid=2981757',
  'https://www.voki.com/site/pickup?chsm=007275daae1363c5599d3bae7e3ab08a',
  'https://www.voki.com/site/pickup/extra?scid=2981757&chsm=007275daae1363c5599d3bae7e3ab08a',
  'https://www.voki.com/x/site/pickup?scid=2981757&chsm=007275daae1363c5599d3bae7e3ab08a',
  'https://evil.test/site/pickup?scid=2981757&chsm=007275daae1363c5599d3bae7e3ab08a',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.voki.com/site/pickup?chsm=007275daae1363c5599d3bae7e3ab08a&utm_source=feed&scid=2981757',
    'https://www.voki.com/site/pickup?scid=2981757&chsm=007275daae1363c5599d3bae7e3ab08a',
  ],
  [
    'http://www.voki.com/site/pickup?scid=2981757&chsm=007275daae1363c5599d3bae7e3ab08a',
    'https://www.voki.com/site/pickup?scid=2981757&chsm=007275daae1363c5599d3bae7e3ab08a',
  ],
  [
    'https://www.voki.com/pickup.php?scid=2981757&chsm=007275daae1363c5599d3bae7e3ab08a',
    'https://www.voki.com/site/pickup?scid=2981757&chsm=007275daae1363c5599d3bae7e3ab08a',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.voki.com/Site/Pickup/?scid=2981757&chsm=007275daae1363c5599d3bae7e3ab08a',
    'https://www.voki.com/site/pickup?scid=2981757&chsm=007275daae1363c5599d3bae7e3ab08a',
  ],
  [
    'https://www.voki.com/site/pickup?scid=3208798&amp;chsm=6bc4b935c35a384948fdfa3414d1b80e',
    'https://www.voki.com/site/pickup?scid=3208798&chsm=6bc4b935c35a384948fdfa3414d1b80e',
  ],
  [
    'https://voki.com/site/pickup?scid=2981757&chsm=007275daae1363c5599d3bae7e3ab08a',
    'https://www.voki.com/site/pickup?scid=2981757&chsm=007275daae1363c5599d3bae7e3ab08a',
  ],
]

describe('voki', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(voki, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(voki.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(voki, [value, expected], false)
  })

  it.todo('should write the retired Flash player as the scene its doc URL names', () => {
    // `vhss-d.oddcast.com/vhss_editors/voki_player.swf?doc=…/getvoki/chsm={chsm}%26sc={sc}` names
    // the scene inside its `doc` URL, escaped or not. Expected: the main URL
    // `https://www.voki.com/site/pickup?scid={sc}&chsm={chsm}`, once a row may read a URL inside
    // a query value.
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(voki, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(voki, [value, expected], true)
    })
  })
})
