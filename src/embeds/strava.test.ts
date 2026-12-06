import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { strava } from './strava.js'

const embedCases: Array<EmbedCase> = [
  ['https://strava-embeds.com/activity/2243948928', 'activity', { activityId: '2243948928' }],
  [
    'https://strava-embeds.com/route/3402113647713460798',
    'route',
    { routeId: '3402113647713460798' },
  ],
  [
    'https://strava-embeds.com/route/3498503191028593260?token=Lk5027SO0Yu2iIF-TkH_hXz47g9Jr-mT7ANe6CTpqkA',
    'route',
    { routeId: '3498503191028593260', token: 'Lk5027SO0Yu2iIF-TkH_hXz47g9Jr-mT7ANe6CTpqkA' },
  ],
  [
    'https://www.strava.com/activities/2243948928',
    'activity',
    { scheme: 'https', host: 'www.strava.com', activityId: '2243948928' },
  ],
  [
    'https://www.strava.com/routes/3402113647713460798',
    'route',
    { scheme: 'https', host: 'www.strava.com', routeId: '3402113647713460798' },
  ],
  [
    'https://www.strava.com/activities/2243948928/embed/ca9c763ae38ff1185efd6519fe41dcfc4896619e',
    'activity',
    {
      scheme: 'https',
      host: 'www.strava.com',
      activityId: '2243948928',
      embedToken: 'ca9c763ae38ff1185efd6519fe41dcfc4896619e',
    },
  ],
  [
    'http://app.strava.com/runs/25546797/embed/c4f8dbaa8bd6757167ccef33043bc88b1e8edf6c',
    'activity',
    {
      scheme: 'http',
      host: 'app.strava.com',
      activityId: '25546797',
      embedToken: 'c4f8dbaa8bd6757167ccef33043bc88b1e8edf6c',
    },
  ],
  [
    'https://strava-embeds.com/activity/my-morning-ride',
    'activity',
    { activityId: 'my-morning-ride' },
  ],
  [
    'https://www.strava.com/athletes/272804/activity-summary/133c0d3a53054081d3d78462df746abb727dfd78',
    'athlete',
    { athleteId: '272804', token: '133c0d3a53054081d3d78462df746abb727dfd78' },
  ],
  [
    'http://app.strava.com/athletes/272804/activity-summary/133c0d3a53054081d3d78462df746abb727dfd78',
    'athlete',
    {
      scheme: 'http',
      host: 'app.strava.com',
      athleteId: '272804',
      token: '133c0d3a53054081d3d78462df746abb727dfd78',
    },
  ],
  [
    'https://www.strava.com/athletes/6960345/latest-rides/100b02c43baa972479f6c0fe3e7b8b5a89929428',
    'athlete-rides',
    { athleteId: '6960345', token: '100b02c43baa972479f6c0fe3e7b8b5a89929428' },
  ],
  [
    'https://www.strava.com/clubs/240576/latest-rides/c8e7c1242bac2b297307ccf7e5fce94abd1fa08f?show_rides=true',
    'club-rides',
    {
      clubId: '240576',
      token: 'c8e7c1242bac2b297307ccf7e5fce94abd1fa08f',
      show_rides: 'true',
    },
  ],
  [
    'https://www.strava.com/clubs/wtcvathorst/latest-rides/c762b6e69cad2292482dcc3843a5b77eaeca4135',
    'club-rides',
    { clubId: 'wtcvathorst', token: 'c762b6e69cad2292482dcc3843a5b77eaeca4135' },
  ],
  ['https://www.strava.com/segments/5096399/embed', 'segment', { segmentId: '5096399' }],
  [
    'https://www.strava.com/segments/5096399',
    'segment',
    { scheme: 'https', host: 'www.strava.com', segmentId: '5096399' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://strava-embeds.com/Activity/2243948928', 'activity', { activityId: '2243948928' }],
  ['https://strava-embeds.com/activity/2243948928/', 'activity', { activityId: '2243948928' }],
  [
    'https://www.strava.com/activities/2243948928/',
    'activity',
    { scheme: 'https', host: 'www.strava.com', activityId: '2243948928' },
  ],
  ['https://www.strava.com/SEGMENTS/5096399/EMBED', 'segment', { segmentId: '5096399' }],
]

const refusedEmbedValues: Array<string> = [
  'https://www.strava.com/',
  'https://strava-embeds.com/segments/17975533403',
  'https://strava-embeds.com/activity/2243948928/extra',
  'https://www.strava.com/segments/5096399/leaderboard',
  'https://www.strava.com/segments/5096399/embed/x',
  'https://evil.test/activities/2243948928/embed/ca9c7',
  'https://strava-embeds.com.evil.test/activity/2243948928',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://strava-embeds.com/route/3402113647713460798?fullWidth=true&style=standard&clubId=1495648&fromEmbed=true#ns=c21c0aec-0a2d-4a1a-9482-fc9bc93fc379&mapHash=8.34/42.504/-72.523',
    'https://strava-embeds.com/route/3402113647713460798',
  ],
  [
    'https://strava-embeds.com/route/3498503191028593260?style=standard&fromEmbed=true&token=Lk5027SO0Yu2iIF-TkH_hXz47g9Jr-mT7ANe6CTpqkA',
    'https://strava-embeds.com/route/3498503191028593260?token=Lk5027SO0Yu2iIF-TkH_hXz47g9Jr-mT7ANe6CTpqkA',
  ],
  [
    'https://www.strava.com/activities/2243948928/embed/ca9c763ae38ff1185efd6519fe41dcfc4896619e',
    'https://strava-embeds.com/activity/2243948928',
  ],
  [
    'http://app.strava.com/runs/25546797/embed/c4f8dbaa8bd6757167ccef33043bc88b1e8edf6c',
    'https://strava-embeds.com/activity/25546797',
  ],
  ['https://www.strava.com/activities/2243948928', 'https://strava-embeds.com/activity/2243948928'],
  [
    'https://strava.com/routes/3402113647713460798',
    'https://strava-embeds.com/route/3402113647713460798',
  ],
  [
    'http://app.strava.com/athletes/272804/activity-summary/133c0d3a53054081d3d78462df746abb727dfd78',
    'https://www.strava.com/athletes/272804/activity-summary/133c0d3a53054081d3d78462df746abb727dfd78',
  ],
  [
    'https://www.strava.com/athletes/58546/activity-summary/d2f6253e9d1621d8f5eacc4cc65a53557327f4e9?show_rides=true',
    'https://www.strava.com/athletes/58546/activity-summary/d2f6253e9d1621d8f5eacc4cc65a53557327f4e9',
  ],
  [
    'https://www.strava.com/clubs/240576/latest-rides/c8e7c1242bac2b297307ccf7e5fce94abd1fa08f?show_rides=true&utm_source=feed',
    'https://www.strava.com/clubs/240576/latest-rides/c8e7c1242bac2b297307ccf7e5fce94abd1fa08f?show_rides=true',
  ],
  [
    'https://www.strava.com/clubs/1436739/latest-rides/6179b9e56a897daaa96443aa4bbce1c8509d0b0f?show_rides=false',
    'https://www.strava.com/clubs/1436739/latest-rides/6179b9e56a897daaa96443aa4bbce1c8509d0b0f?show_rides=false',
  ],
  ['http://www.strava.com/segments/5096399/embed', 'https://www.strava.com/segments/5096399/embed'],
  ['https://strava.com/segments/5096399', 'https://www.strava.com/segments/5096399/embed'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://strava-embeds.com/activity/2243948928?style=standard',
    'https://www.strava.com/activities/2243948928',
  ],
  [
    'https://www.strava.com/activities/2243948928/embed/ca9c763ae38ff1185efd6519fe41dcfc4896619e',
    'https://www.strava.com/activities/2243948928',
  ],
  [
    'https://strava-embeds.com/route/3402113647713460798',
    'https://www.strava.com/routes/3402113647713460798',
  ],
  ['https://www.strava.com/segments/5096399/embed', 'https://www.strava.com/segments/5096399'],
]

const pagelessEmbedValues: Array<string> = [
  'https://strava-embeds.com/activity/2243948928?token=Lk5027SO0Yu2iIF-TkH_hXz47g9Jr-mT7ANe6CTpqkA',
  'https://strava-embeds.com/route/3498503191028593260?token=Lk5027SO0Yu2iIF-TkH_hXz47g9Jr-mT7ANe6CTpqkA',
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://strava-embeds.com/Activity/2243948928/',
    'https://strava-embeds.com/activity/2243948928',
  ],
  [
    'https://strava-embeds.com/route/3402113647713460798?style=standard&amp;token=Lk5027SO0Yu2iIF-TkH_hXz47g9Jr-mT7ANe6CTpqkA',
    'https://strava-embeds.com/route/3402113647713460798?token=Lk5027SO0Yu2iIF-TkH_hXz47g9Jr-mT7ANe6CTpqkA',
  ],
]

describe('strava', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(strava, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(strava.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(strava, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(strava.getPageUrl(value)).toBe(expected)
  })

  it.each(pagelessEmbedValues)('should build no page for the private item %s', (value) => {
    expect(strava.getPageUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(strava, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(strava, [value, expected], true)
    })
  })
})
