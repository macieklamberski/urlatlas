import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { flipsnack } from './flipsnack.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://cdn.flipsnack.com/widget/v2/widget.html?hash=fxn3qutra',
    'flipbook',
    { hash: 'fxn3qutra' },
  ],
  [
    'https://cdn.flipsnack.com/widget/v2/widget.html?hash=FXN3QUTRA',
    'flipbook',
    { hash: 'FXN3QUTRA' },
  ],
  [
    'https://cdn.flipsnack.com/widget/v2/flipsnackwidget.html?hash=ftmlwjntw&bgcolor=EEEEEE&t=1496756337',
    'flipbook',
    { scheme: 'https', host: 'cdn.flipsnack.com', hash: 'ftmlwjntw' },
  ],
  [
    'https://cdn.flipsnack.com/widget/flipsnackwidget.html?hash=ftkldea3z&bgcolor=EEEEEE&t=1490487692',
    'flipbook',
    { scheme: 'https', host: 'cdn.flipsnack.com', hash: 'ftkldea3z' },
  ],
  [
    'http://files.flipsnack.com/iframe/embed.html?hash=fu8a6imu&wmode=window&bgcolor=EEEEEE&t=1336216266',
    'flipbook',
    { scheme: 'http', host: 'files.flipsnack.com', hash: 'fu8a6imu' },
  ],
  [
    'https://player.flipsnack.com/?hash=OURDRThEN0Q3NUUrZHhuc3VqMWd2dQ==',
    'player',
    { playerHash: 'OURDRThEN0Q3NUUrZHhuc3VqMWd2dQ==' },
  ],
  [
    'https://player.flipsnack.com?hash=QzhBN0E5RkY4RDYreHRuMmMxdmU0Nw==',
    'player',
    { playerHash: 'QzhBN0E5RkY4RDYreHRuMmMxdmU0Nw==' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://cdn.flipsnack.com/Widget/v2/Widget.html?hash=fxn3qutra',
    'flipbook',
    { hash: 'fxn3qutra' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://cdn.flipsnack.com/widget/v2/widget.html',
  'https://cdn.flipsnack.com/widget/v2/viewer.html?hash=fxn3qutra',
  'https://cdn.flipsnack.com/videos/fxn3qutra.mp4',
  'https://player.flipsnack.com/viewer?hash=OURDRThEN0Q3NUUrZHhuc3VqMWd2dQ==',
  'https://evil.test/widget/v2/widget.html?hash=fxn3qutra',
  'https://evil.test/?hash=OURDRThEN0Q3NUUrZHhuc3VqMWd2dQ==',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://cdn.flipsnack.com/widget/v2/widget.html?hash=fxn3qutra&utm_source=newsletter',
    'https://cdn.flipsnack.com/widget/v2/widget.html?hash=fxn3qutra',
  ],
  [
    'http://files.flipsnack.com/iframe/embed.html?hash=fu8a6imu&wmode=window&bgcolor=EEEEEE&t=1336216266',
    'https://cdn.flipsnack.com/widget/v2/widget.html?hash=fu8a6imu',
  ],
  [
    'https://cdn.flipsnack.com/widget/flipsnackwidget.html?hash=ftkldea3z&bgcolor=EEEEEE&t=1490487692',
    'https://cdn.flipsnack.com/widget/v2/widget.html?hash=ftkldea3z',
  ],
  [
    'https://player.flipsnack.com?hash=OURDRThEN0Q3NUUrZHhuc3VqMWd2dQ==',
    'https://player.flipsnack.com/?hash=OURDRThEN0Q3NUUrZHhuc3VqMWd2dQ==',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://cdn.flipsnack.com/Widget/v2/Widget.html?hash=fxn3qutra',
    'https://cdn.flipsnack.com/widget/v2/widget.html?hash=fxn3qutra',
  ],
]

describe('flipsnack', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(flipsnack, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(flipsnack.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(flipsnack, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(flipsnack, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(flipsnack, [value, expected], true)
    })
  })
})
