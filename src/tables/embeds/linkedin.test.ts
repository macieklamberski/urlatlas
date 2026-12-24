import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { linkedin } from './linkedin.js'

const embedCases: Array<EmbedCase> = [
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
      host: 'www.linkedin.com',
      slug: 'justinbibb_a-warning-to-seattle-dont-become-the-next',
      activityId: '7427377738166071296',
      token: 'AVup',
    },
  ],
  [
    'https://www.linkedin.com/feed/update/urn:li:share:7382521851400372224',
    'post',
    { scheme: 'https', host: 'www.linkedin.com', urn: 'urn:li:share:7382521851400372224' },
  ],
  [
    'https://fr.linkedin.com/posts/justinbibb_a-warning-to-seattle-dont-become-the-next-activity-7427377738166071296-AVup',
    'post',
    {
      scheme: 'https',
      host: 'fr.linkedin.com',
      slug: 'justinbibb_a-warning-to-seattle-dont-become-the-next',
      activityId: '7427377738166071296',
      token: 'AVup',
    },
  ],
  [
    'https://uk.linkedin.com/feed/update/urn:li:share:7382521851400372224',
    'post',
    { scheme: 'https', host: 'uk.linkedin.com', urn: 'urn:li:share:7382521851400372224' },
  ],
  [
    'https://fr.linkedin.com/embed/feed/update/urn:li:activity:7427377738166071296',
    'post',
    { scheme: 'https', host: 'fr.linkedin.com', activityId: '7427377738166071296' },
  ],
  [
    'https://fr.linkedin.com/embed/feed/update/urn:li:share:6626097641602281472',
    'post',
    { scheme: 'https', host: 'fr.linkedin.com', urn: 'urn:li:share:6626097641602281472' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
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

const refusedEmbedValues: Array<string> = [
  'https://www.linkedin.com/EMBED/FEED/UPDATE/urn:li:share:6626097641602281472',
  'https://www.linkedin.com/embed/feed/comment/urn:li:comment:6626097641602281472',
  'https://www.linkedin.com/embed/posts/update/urn:li:share:6626097641602281472',
  'https://www.linkedin.com/posts/feed/update/urn:li:share:6626097641602281472',
  'https://www.linkedin.com/embeds/publishingEmbed.html?articleId=787445654',
  'https://www.linkedin.com/in/gokhangerdan',
  'https://evil.test/embed/feed/update/urn:li:share:6626097641602281472',
  'https://business.linkedin.com/posts/justinbibb_a-warning-to-seattle-dont-become-the-next-activity-7427377738166071296-AVup',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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
  [
    'https://uk.linkedin.com/posts/justinbibb_a-warning-to-seattle-dont-become-the-next-activity-7427377738166071296-AVup',
    'https://www.linkedin.com/embed/feed/update/urn:li:activity:7427377738166071296',
  ],
  [
    'https://fr.linkedin.com/feed/update/urn:li:activity:7427377738166071296',
    'https://www.linkedin.com/embed/feed/update/urn:li:activity:7427377738166071296',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://linkedin.com/feed/update/urn:li:ugcPost:7452779456496050176/',
    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7452779456496050176',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.linkedin.com/embed/feed/update/urn:li:activity:7493943835853750272',
    'https://www.linkedin.com/feed/update/urn:li:activity:7493943835853750272',
  ],
  [
    'https://www.linkedin.com/embed/feed/update/urn:li:share:6626097641602281472',
    'https://www.linkedin.com/feed/update/urn:li:share:6626097641602281472',
  ],
]

describe('linkedin', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(linkedin, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(linkedin.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(linkedin, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(linkedin.getPageUrl(value)).toBe(expected)
  })

  it.todo('should read a share page as the frame of its activity', () => {
    // `linkedin.com/posts/{slug}-activity-{id}-{token}` names the post's activity, and the frame
    // plays `urn:li:activity:{id}`. A row writing that urn needs a main URL another row writes.
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(linkedin, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(linkedin, [value, expected], true)
    })
  })
})
