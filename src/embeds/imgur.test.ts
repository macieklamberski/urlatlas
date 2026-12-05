import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { imgur } from './imgur.js'

const playerCases: Array<PlayerCase> = [
  ['https://imgur.com/a/KVfuRXc/embed', 'album', { id: 'KVfuRXc' }],
  [
    'https://imgur.com/a/this-is-why-KVfuRXc',
    'album',
    { scheme: 'https', host: 'imgur.com', slug: 'this-is-why', id: 'KVfuRXc' },
  ],
  ['https://imgur.com/a/16lVn5E', 'album', { scheme: 'https', host: 'imgur.com', id: '16lVn5E' }],
  [
    'https://imgur.com/gallery/this-is-why-KVfuRXc',
    'album',
    { scheme: 'https', host: 'imgur.com', slug: 'this-is-why', id: 'KVfuRXc' },
  ],
  [
    'https://imgur.com/gallery/CajzWlF',
    'album',
    { scheme: 'https', host: 'imgur.com', id: 'CajzWlF' },
  ],
  [
    'https://imgur.com/t/aww/nom-nom-9xCXfv8',
    'album',
    { scheme: 'https', host: 'imgur.com', tag: 'aww', slug: 'nom-nom', id: '9xCXfv8' },
  ],
  [
    'http://imgur.com/topic/Funny/N8rOudd',
    'album',
    { scheme: 'http', host: 'imgur.com', tag: 'Funny', id: 'N8rOudd' },
  ],
  ['https://imgur.com/iUq9luK/embed', 'image', { id: 'iUq9luK' }],
  ['https://imgur.com/iUq9luK', 'image', { scheme: 'https', host: 'imgur.com', id: 'iUq9luK' }],
  [
    'https://imgur.com/r/funny/iUq9luK',
    'image',
    { scheme: 'https', host: 'imgur.com', subreddit: 'funny', id: 'iUq9luK' },
  ],
  ['http://i.imgur.com/iUq9luK.gifv#embed', 'image', { scheme: 'http', id: 'iUq9luK' }],
  ['https://imgur.com/pVa2_rXL', 'image', { scheme: 'https', host: 'imgur.com', id: 'pVa2_rXL' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://m.imgur.com/a/4dD8XWO/',
    'album',
    { scheme: 'https', host: 'm.imgur.com', id: '4dD8XWO' },
  ],
  ['https://imgur.com/iUq9luK/embed/', 'image', { id: 'iUq9luK' }],
]

const refusedPlayerValues: Array<string> = [
  'https://imgur.com/',
  'https://imgur.com/t/cats',
  'https://imgur.com/pVa2rXL.jpg',
  'https://imgur.com/pVa2rXL.gifv',
  'https://imgur.com/pVa2%2FrXL',
  'https://imgur.com/gallery/cats-pVa2%2FrXL',
  'https://imgur.com/A/KVfuRXc/EMBED',
  'https://i.imgur.com/pVa2rXL.mp4',
  'https://i.imgur.com/x/iUq9luK.gifv',
  'https://i.stack.imgur.com/pVa2rXL.png',
  'https://imgur.com.evil.test/pVa2rXL/embed',
  'https://evil.test/pVa2rXL/embed',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://imgur.com/gallery/this-is-why-KVfuRXc', 'https://imgur.com/a/KVfuRXc/embed'],
  ['https://imgur.com/t/aww/nom-nom-9xCXfv8', 'https://imgur.com/a/9xCXfv8/embed'],
  ['https://imgur.com/pVa2rXL/embed?pub=true&w=540', 'https://imgur.com/pVa2rXL/embed'],
  ['http://i.imgur.com/iUq9luK.gifv#embed', 'https://imgur.com/iUq9luK/embed'],
  ['https://imgur.com/r/funny/iUq9luK', 'https://imgur.com/iUq9luK/embed'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://imgur.com/pVa2rXL/embed?pub=true&amp;ref=https%3A%2F%2Fexample.com&amp;w=540',
    'https://imgur.com/pVa2rXL/embed',
  ],
  ['https://www.imgur.com/a/KVfuRXc/', 'https://imgur.com/a/KVfuRXc/embed'],
]

describe('imgur', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(imgur, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(imgur.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(imgur, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(imgur, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(imgur, [value, expected], true)
    })
  })
})
