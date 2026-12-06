import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The embed dialog writes the viewer as `index.html`, a script that sends the browser on to
// `mobile/index.html`, and the book's folder answers with the same script. The viewer's S3 bucket
// serves the same files with the bucket as the first segment of the path. The viewer opens on the
// page its fragment names in `p`. The book's page on the main site, `anyflip.com/{user}/{book}/`,
// shows the same book. A shelf route, as `/bookcase/{shelf}`, reads as a book that does not exist.
const embeds = embedRows([
  {
    key: 'book',
    main: 'https://online.anyflip.com/{user}/{book}/index.html#p={p}',
    aliases: [
      'https://online.anyflip.com/{user}/{book}/mobile/index.html#p={p}',
      'https://online.anyflip.com/{user}/{book}/#p={p}',
      'https://s3.amazonaws.com/online.anyflip.com/{user}/{book}/index.html#p={p}',
      'https://s3.amazonaws.com/online.anyflip.com/{user}/{book}/mobile/index.html#p={p}',
      'https://s3.amazonaws.com/online.anyflip.com/{user}/{book}/#p={p}',
    ],
    page: 'https://anyflip.com/{user}/{book}',
  },
  {
    key: 'book',
    main: 'https://online.anyflip.com/{user}/{book}/index.html',
    aliases: [
      'https://online.anyflip.com/{user}/{book}/mobile/index.html',
      'https://online.anyflip.com/{user}/{book}/',
      'https://s3.amazonaws.com/online.anyflip.com/{user}/{book}/index.html',
      'https://s3.amazonaws.com/online.anyflip.com/{user}/{book}/mobile/index.html',
      'https://s3.amazonaws.com/online.anyflip.com/{user}/{book}/',
    ],
    page: 'https://anyflip.com/{user}/{book}',
  },
])

// A viewer keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const anyflip = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
