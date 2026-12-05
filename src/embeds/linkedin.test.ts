import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { linkedin } from './linkedin.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://www.linkedin.com/embed/feed/update/urn:li:share:6626097641602281472',
    'post',
    { urn: 'urn:li:share:6626097641602281472' },
  ],
  [
    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7464944835901325312',
    'post',
    { urn: 'urn:li:ugcPost:7464944835901325312' },
  ],
  [
    'https://www.linkedin.com/embed/feed/update/urn%3Ali%3Ashare%3A6626097641602281472',
    'post',
    { urn: 'urn:li:share:6626097641602281472' },
  ],
  [
    'https://www.linkedin.com/embed/feed/update/urn:li:activity:7493943835853750272',
    'post',
    { activityId: '7493943835853750272' },
  ],
  [
    'https://www.linkedin.com/posts/justinbibb_a-warning-to-seattle-dont-become-the-next-activity-7427377738166071296-AVup',
    'post',
    {
      scheme: 'https',
      slug: 'justinbibb_a-warning-to-seattle-dont-become-the-next',
      activityId: '7427377738166071296',
      token: 'AVup',
    },
  ],
  [
    'https://www.linkedin.com/feed/update/urn:li:share:7382521851400372224',
    'post',
    { scheme: 'https', urn: 'urn:li:share:7382521851400372224' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://linkedin.com/embed/feed/update/urn:li:ugcPost:7452779456496050176',
    'post',
    { urn: 'urn:li:ugcPost:7452779456496050176' },
  ],
  [
    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7452779456496050176/',
    'post',
    { urn: 'urn:li:ugcPost:7452779456496050176' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.linkedin.com/EMBED/FEED/UPDATE/urn:li:share:6626097641602281472',
  'https://www.linkedin.com/embed/feed/comment/urn:li:comment:6626097641602281472',
  'https://www.linkedin.com/embed/posts/update/urn:li:share:6626097641602281472',
  'https://www.linkedin.com/posts/feed/update/urn:li:share:6626097641602281472',
  'https://www.linkedin.com/embeds/publishingEmbed.html?articleId=787445654',
  'https://www.linkedin.com/in/gokhangerdan',
  'https://evil.test/embed/feed/update/urn:li:share:6626097641602281472',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.linkedin.com/posts/justinbibb_a-warning-to-seattle-dont-become-the-next-activity-7427377738166071296-AVup?utm_source=share',
    'https://www.linkedin.com/embed/feed/update/urn:li:activity:7427377738166071296',
  ],
  [
    'https://www.linkedin.com/posts/trevorowens_such-an-honor-to-be-inducted-and-welcomed-activity-7389502507909066752-_lTB',
    'https://www.linkedin.com/embed/feed/update/urn:li:activity:7389502507909066752',
  ],
  [
    'https://www.linkedin.com/posts/orenetzioni_moltbook-is-to-agent-networks-as-myspace-activity-7424519259973861378-C4_W',
    'https://www.linkedin.com/embed/feed/update/urn:li:activity:7424519259973861378',
  ],
  [
    'https://www.linkedin.com/embed/feed/update/urn:li:share:7382521851400372224?collapsed=1',
    'https://www.linkedin.com/embed/feed/update/urn:li:share:7382521851400372224',
  ],
  [
    'http://www.linkedin.com/feed/update/urn:li:activity:6399565589790236672',
    'https://www.linkedin.com/embed/feed/update/urn:li:activity:6399565589790236672',
  ],
  [
    'https://www.linkedin.com/embed/feed/update/urn%3Ali%3Ashare%3A6626097641602281472',
    'https://www.linkedin.com/embed/feed/update/urn:li:share:6626097641602281472',
  ],
  [
    'https://www.linkedin.com/embed/feed/update/urn:li:share:123%2F..%2Fx',
    'https://www.linkedin.com/embed/feed/update/urn:li:share:123%2F..%2Fx',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://linkedin.com/feed/update/urn:li:ugcPost:7452779456496050176/',
    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7452779456496050176',
  ],
]

describe('linkedin', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(linkedin, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(linkedin.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(linkedin, [value, expected], false)
  })

  it.todo('should read a share page as the frame of its activity', () => {
    // `linkedin.com/posts/{slug}-activity-{id}-{token}` names the post's activity, and the frame
    // plays `urn:li:activity:{id}`. A row writing that urn needs a main URL another row writes.
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(linkedin, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(linkedin, [value, expected], true)
    })
  })
})
