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
  [
    'http://vhss-d.oddcast.com/vhss_editors/voki_player.swf?doc=http://vhss-d.oddcast.com/php/vhss_editors/getvoki/chsm=3edcf5f086b130f93d1406299863e1a4%26sc=6133078',
    'scene',
    { scid: '6133078', chsm: '3edcf5f086b130f93d1406299863e1a4' },
  ],
  [
    'http://vhss-d.oddcast.com/vhss_editors/voki_player.swf?doc=http%3A%2F%2Fvhss-d.oddcast.com%2Fphp%2Fvhss_editors%2Fgetvoki%2Fchsm%3D2fb008c528e67dff89c71fa8537825c6%26sc%3D3050018',
    'scene',
    { scid: '3050018', chsm: '2fb008c528e67dff89c71fa8537825c6' },
  ],
  [
    'http://vhss-a.oddcast.com/vhss_editors/voki_player.swf?doc=http%3A%2F%2Fvhss-d.oddcast.com%2Fphp%2Fvhss_editors%2Fgetvoki%2Fchsm%3D0832f9649b4a0dc9ecc5a64c8d44f60c%26sc%3D87897',
    'scene',
    { scid: '87897', chsm: '0832f9649b4a0dc9ecc5a64c8d44f60c' },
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
  'http://vhss-d.oddcast.com/vhss_editors/voki_player.swf?doc=',
  'http://vhss-d.oddcast.com/vhss_editors/voki_player.swf?doc=http%3A%2F%2Fvhss-d.oddcast.com%2Fphp%2Fvhss_editors%2Fgetvoki%2Fchsm=631cce3b6b1bb63568035e9ad179caee',
  'http://vhss-d.oddcast.com/vhss_editors/voki_player.swf?doc=http%3A%2F%2Fvhss-d.oddcast.com%2Fphp%2Fvhss_editors%2Fgetother%2Fchsm=631cce3b6b1bb63568035e9ad179caee%26sc=7715476',
  'http://vhss-d.oddcast.com/vhss_editors/other_player.swf?doc=http%3A%2F%2Fvhss-d.oddcast.com%2Fphp%2Fvhss_editors%2Fgetvoki%2Fchsm=631cce3b6b1bb63568035e9ad179caee%26sc=7715476',
  'http://vhss-d.oddcast.com/voki_embed_functions.php',
  'https://evil.test/vhss_editors/voki_player.swf?doc=http%3A%2F%2Fvhss-d.oddcast.com%2Fphp%2Fvhss_editors%2Fgetvoki%2Fchsm=631cce3b6b1bb63568035e9ad179caee%26sc=7715476',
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
  [
    'http://vhss-d.oddcast.com/vhss_editors/voki_player.swf?doc=http%3A%2F%2Fvhss-d.oddcast.com%2Fphp%2Fvhss_editors%2Fgetvoki%2Fchsm=3edcf5f086b130f93d1406299863e1a4%26sc=6133078',
    'https://www.voki.com/site/pickup?scid=6133078&chsm=3edcf5f086b130f93d1406299863e1a4',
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

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(voki, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(voki, [value, expected], true)
    })
  })
})
