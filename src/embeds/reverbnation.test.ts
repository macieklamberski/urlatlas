import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { reverbnation } from './reverbnation.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://www.reverbnation.com/widget_code/html_widget/artist_1018382',
    'widget',
    { id: 'artist_1018382' },
  ],
  [
    'https://www.reverbnation.com/widget_code/html_widget/Playlist_957851',
    'widget',
    { id: 'Playlist_957851' },
  ],
  [
    'https://www.reverbnation.com/widget_code/html_widget/Album_170738?widget_id=55&context_type=album',
    'widget',
    { id: 'Album_170738', widget_id: '55' },
  ],
  [
    'https://www.reverbnation.com/widget_code/html_widget/artist_3930057?widget_id=55&pwc[song_ids]=34482761&context_type=song&spoid=promoter_2740&pwc[size]=small&pwc[branded]=1&pwc[color]=dark',
    'widget',
    { id: 'artist_3930057', widgetId: '55', songIds: '34482761' },
  ],
  [
    'https://www.reverbnation.com/widget_code/html_widget/playlist_3560811?widget_id=55&pwc[included_songs]=1&context_type=playlist&pwc[size]=small',
    'widget',
    { id: 'playlist_3560811', widgetId: '55', includedSongs: '1' },
  ],
  [
    'http://www.reverbnation.com/widget_code/html_widget/artist_175461?widget_id=50&posted_by=fan_1899577&pwc[design]=default&pwc[background_color]=%23333333&pwc[included_songs]=0&pwc[song_ids]=7025881&pwc[photo]=1%2C0&pwc[size]=fit',
    'widget',
    { id: 'artist_175461', widgetId: '50', includedSongs: '0', songIds: '7025881' },
  ],
  [
    'http://cache.reverbnation.com/widgets/swf/40/pro_widget.swf?id=artist_1354004&posted_by=&skin_id=PWAS1006&background_color=000000&auto_play=false',
    'widget',
    { id: 'artist_1354004', revision: '40', player: 'pro_widget' },
  ],
  [
    'http://cache.reverbnation.com/widgets/swf/15/widgetPlayer.swf?emailPlaylist=Playlist_957851&backgroundcolor=EEEEEE&autoPlay=false',
    'widget',
    { id: 'Playlist_957851', revision: '15', player: 'widgetPlayer' },
  ],
  [
    'http://cache.reverbnation.com/widgets/swf/29/tuneWidget.swf?twID=artist_164003',
    'widget',
    { id: 'artist_164003', revision: '29', player: 'tuneWidget' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://reverbnation.com/widget_code/html_widget/artist_1018382',
    'widget',
    { id: 'artist_1018382' },
  ],
  [
    'https://www.reverbnation.com/widget_code/html_widget/artist_1018382/',
    'widget',
    { id: 'artist_1018382' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.reverbnation.com/widget_code/html_widget',
  'https://www.reverbnation.com/widget_code/html_widget/1018382',
  'https://www.reverbnation.com/widget_code/html_widget/..%2Fartist_1018382',
  'https://www.reverbnation.com/WIDGET_CODE/HTML_WIDGET/artist_1018382',
  'https://www.reverbnation.com/billyjonesbluez',
  'http://www.reverbnation.com/widgets/trk?id=artist_1018382',
  'http://cache.reverbnation.com/widgets/swf/15/widgetPlayer.swf',
  'http://cache.reverbnation.com/widgets/swf/40/pro_widget.swf?id=admin%2Fartist_1354004',
  'http://cache.reverbnation.com/assets/widgets/swf/40/pro_widget.swf?id=artist_1354004',
  'http://cache.reverbnation.com/widgets/content/13/footer.png',
  'https://evil.test/widget_code/html_widget/artist_1018382',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.reverbnation.com/widget_code/html_widget/artist_1018382?widget_id=55&pwc[size]=fit&utm_source=newsletter&utm_campaign=spring&fbclid=abc',
    'https://www.reverbnation.com/widget_code/html_widget/artist_1018382?widget_id=55',
  ],
  [
    'https://www.reverbnation.com/widget_code/html_widget/artist_5181346?widget_id=55&pwc[song_ids]=25061544&context_type=song&pwc[size]=small',
    'https://www.reverbnation.com/widget_code/html_widget/artist_5181346?widget_id=55&pwc[song_ids]=25061544',
  ],
  [
    'http://www.reverbnation.com/widget_code/html_widget/artist_175461?widget_id=50&posted_by=fan_1899577&pwc[design]=default&pwc[background_color]=%23333333&pwc[included_songs]=0&pwc[song_ids]=7025881&pwc[photo]=1%2C0&pwc[size]=fit',
    'https://www.reverbnation.com/widget_code/html_widget/artist_175461?widget_id=50&pwc[included_songs]=0&pwc[song_ids]=7025881',
  ],
  [
    'http://cache.reverbnation.com/widgets/swf/13/widgetPlayerMini.swf?emailPlaylist=artist_351836&backgroundcolor=5C2424&font_color=FFFFFF',
    'https://www.reverbnation.com/widget_code/html_widget/artist_351836',
  ],
  [
    'https://cache.reverbnation.com/widgets/swf/54/pro_widget.swf?id=artist_1018382',
    'https://www.reverbnation.com/widget_code/html_widget/artist_1018382',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://reverbnation.com/widget_code/html_widget/artist_1018382?widget_id=50',
    'https://www.reverbnation.com/widget_code/html_widget/artist_1018382?widget_id=50',
  ],
  [
    'https://www.reverbnation.com/widget_code/html_widget/artist_1018382/',
    'https://www.reverbnation.com/widget_code/html_widget/artist_1018382',
  ],
]

describe('reverbnation', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(reverbnation, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(reverbnation.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(reverbnation, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(reverbnation, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(reverbnation, [value, expected], true)
    })
  })
})
