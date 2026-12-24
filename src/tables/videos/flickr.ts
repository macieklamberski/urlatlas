import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { hosts } from '../pages/flickr.js'

// A video's play route redirects to a signed mp4 of the quality it names. `iphone_wifi` answers
// 404, and `360p` plays the same video.
const videos = urlRows([
  {
    key: 'photo',
    main: '{scheme}://www.flickr.com/photos/{userId}/{photoId}/play/360p/{secret}/',
    aliases: ['{scheme}://{host}/photos/{userId}/{photoId}/play/iphone_wifi/{secret}/'],
  },
  {
    key: 'photo',
    main: '{scheme}://www.flickr.com/photos/{userId}/{photoId}/play/{quality}/{secret}/',
    aliases: ['{scheme}://{host}/photos/{userId}/{photoId}/play/{quality}/{secret}/'],
  },
])

const options = {
  hosts,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const flickr = defineTable(videos, options)
