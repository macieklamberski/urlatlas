import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// A file lives in one data centre, and only that centre's public domain serves it. The app host
// `workdrive.zoho.com` answers 302 from `/embed/{fileId}` to `workdrive.zohoexternal.com`, and
// `workdrive.zohopublic.com` serves the same files, as `workdrive.zohoexternal.eu` serves those of
// `workdrive.zohopublic.eu`. `/embed/{fileId}` is the embed dialog's frame and
// `/external/{linkId}` a share link's page, whose `/embed` suffix serves the same page. Both routes
// answer 500 in capitals and with a trailing slash. `loop` is the only playback parameter the
// dialog writes besides autoplay. An id does not say its centre, so a build writes `.com` unless it
// selects the `eu` or `in` variant.
const embeds = embedRows([
  {
    key: 'file',
    variant: 'com',
    main: 'https://workdrive.zohoexternal.com/embed/{fileId}{?loop}',
    aliases: [
      'https://workdrive.zoho.com/embed/{fileId}{?loop}',
      'https://workdrive.zohopublic.com/embed/{fileId}{?loop}',
    ],
  },
  {
    key: 'file',
    variant: 'eu',
    main: 'https://workdrive.zohopublic.eu/embed/{fileId}{?loop}',
    aliases: ['https://workdrive.zohoexternal.eu/embed/{fileId}{?loop}'],
  },
  { key: 'file', variant: 'in', main: 'https://workdrive.zohoexternal.in/embed/{fileId}{?loop}' },
  {
    key: 'link',
    variant: 'com',
    main: 'https://workdrive.zohoexternal.com/external/{linkId}',
    aliases: [
      'https://workdrive.zohoexternal.com/external/{linkId}/embed',
      'https://workdrive.zoho.com/external/{linkId}',
      'https://workdrive.zoho.com/external/{linkId}/embed',
      'https://workdrive.zohopublic.com/external/{linkId}',
      'https://workdrive.zohopublic.com/external/{linkId}/embed',
    ],
  },
  {
    key: 'link',
    variant: 'eu',
    main: 'https://workdrive.zohopublic.eu/external/{linkId}',
    aliases: ['https://workdrive.zohopublic.eu/external/{linkId}/embed'],
  },
  {
    key: 'link',
    variant: 'in',
    main: 'https://workdrive.zohoexternal.in/external/{linkId}',
    aliases: ['https://workdrive.zohoexternal.in/external/{linkId}/embed'],
  },
])

const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true },
}

export const zohoworkdrive = defineEmbedUrls(embeds, embedOptions)
