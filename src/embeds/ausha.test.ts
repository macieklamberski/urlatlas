import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { ausha } from './ausha.js'

const playerCases: Array<PlayerCase> = [
  ['https://player.ausha.co/?podcastId=BGKwJUJG8D9m&v=3', 'episode', { podcastId: 'BGKwJUJG8D9m' }],
  [
    'https://player.ausha.co/?podcastId=dBDjWc7Y6Pny&v=3&t=30',
    'episode',
    { podcastId: 'dBDjWc7Y6Pny', t: '30' },
  ],
  [
    'https://player.ausha.co/index.html?podcastId=b3GxmHMGPEaQ&v=3',
    'episode',
    { host: 'player.ausha.co', podcastId: 'b3GxmHMGPEaQ', version: '3', scheme: 'https' },
  ],
  [
    'https://widget.ausha.co/index.html?podcastId=BGKwJUJG8D9m&v=2',
    'episode',
    { host: 'widget.ausha.co', podcastId: 'BGKwJUJG8D9m', version: '2', scheme: 'https' },
  ],
  [
    'https://widget.ausha.co/?podcastId=BGKwJUJG8D9m',
    'episode',
    { host: 'widget.ausha.co', podcastId: 'BGKwJUJG8D9m', scheme: 'https' },
  ],
  ['https://player.ausha.co/?showId=4qgQzfO219p2&v=3', 'show', { showId: '4qgQzfO219p2' }],
  [
    'https://widget.ausha.co/index.html?chanId=y8wm8Tlwvv5L&showId=b7z8KuEkzXPd&display=horizontal&v=2&height=200px&mode=latest',
    'show',
    { host: 'widget.ausha.co', showId: 'b7z8KuEkzXPd', version: '2', scheme: 'https' },
  ],
  [
    'https://player.ausha.co/?showId=4qgQzfO219p2&podcastId=YK049s1DdWXX&t=0&v=3&playerId=ausha-vZGt',
    'episode',
    { podcastId: 'YK049s1DdWXX', t: '0' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://player.ausha.co/?color=%23001B2D&v=3',
  'https://player.ausha.co/ausha-player.js?podcastId=BGKwJUJG8D9m',
  'https://podcast.ausha.co/comicsdiscovery?podcastId=BGKwJUJG8D9m',
  'https://www.ausha.co/?podcastId=BGKwJUJG8D9m',
  'https://player.ausha.co/?podcastId=BGKwJUJG8D9m&v=next',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://player.ausha.co/?podcastId=BGKwJUJG8D9m&color=%23001B2D&v=3',
    'https://player.ausha.co/?podcastId=BGKwJUJG8D9m&v=3',
  ],
  [
    'https://player.ausha.co/?podcastId=dBDjWc7Y6Pny&v=3&t=0',
    'https://player.ausha.co/?podcastId=dBDjWc7Y6Pny&v=3&t=0',
  ],
  [
    'https://player.ausha.co/index.html?podcastId=b3GxmHMGPEaQ&v=3',
    'https://player.ausha.co/?podcastId=b3GxmHMGPEaQ&v=3',
  ],
  [
    'https://widget.ausha.co/index.html?chanId=y8wm8Tlwvv5L&showId=b7z8KuEkzXPd&color=%23D0021B&display=horizontal&v=2&height=200px&autonext=1&podcastId=BGA94HJRGq7R',
    'https://player.ausha.co/?podcastId=BGA94HJRGq7R&v=3',
  ],
  [
    'https://player.ausha.co/?podcastId=yknWu4dagvGo&display=vertical&showId=yXGrf5edXR3o&v=3',
    'https://player.ausha.co/?podcastId=yknWu4dagvGo&v=3',
  ],
  [
    'https://player.ausha.co/?showId=4qgQzfO219p2&multishow=false&v=3',
    'https://player.ausha.co/?showId=4qgQzfO219p2&v=3',
  ],
]

describe('ausha', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(ausha, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(ausha.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(ausha, [value, expected], false)
  })
})
