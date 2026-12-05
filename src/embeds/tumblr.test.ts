import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { tumblr } from './tumblr.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://embed.tumblr.com/embed/post/t:9NYQOutKOEXi4aopdzCr9A/144854447139/v2',
    'post',
    { blogKey: 't:9NYQOutKOEXi4aopdzCr9A', postId: '144854447139' },
  ],
  [
    'https://embed.tumblr.com/embed/post/t:_VkZm-01MMUpjze_q_nAXw/820542561034911744',
    'post',
    { blogKey: 't:_VkZm-01MMUpjze_q_nAXw', postId: '820542561034911744' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://embed.tumblr.com/embed/post/9NYQOutKOEXi4aopdzCr9A/144854447139',
  'https://embed.tumblr.com/embed/post/T:9NYQOutKOEXi4aopdzCr9A/144854447139/v2',
  'https://embed.tumblr.com/embed/post/t:9NYQOutKOEXi4aopdzCr9A/144854447139/v2/',
  'https://embed.tumblr.com/embed/post/t:AbCd/latest/v2',
  'https://embed.tumblr.com/embed/post/t:AbCd/v2',
  'https://embed.tumblr.com/embed/blog/t:AbCd/144854447139',
  'https://embed.tumblr.com/share/post/t:AbCd/144854447139/v2',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://embed.tumblr.com/embed/post/t:9NYQOutKOEXi4aopdzCr9A/144854447139/v2?width=542&language=en_US&did=f089eab98efb5ed4e0ba7e0485e22c1e707fd8e8',
    'https://embed.tumblr.com/embed/post/t:9NYQOutKOEXi4aopdzCr9A/144854447139/v2',
  ],
  [
    'https://embed.tumblr.com/embed/post/t:9NYQOutKOEXi4aopdzCr9A/144854447139',
    'https://embed.tumblr.com/embed/post/t:9NYQOutKOEXi4aopdzCr9A/144854447139/v2',
  ],
]

describe('tumblr', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(tumblr, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(tumblr.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(tumblr, [value, expected], false)
  })
})
