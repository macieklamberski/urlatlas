import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

const accountHosts = { tenant: ['cloudflarestream.com'] }

// A publisher's player host serves the image under its own label. On the shared host only the
// bare videodelivery.net serves it: iframe.videodelivery.net answers the same path with the player.
const thumbnails = urlRows([
  { key: 'video', main: '{scheme}://{host}/{videoId}/thumbnails/thumbnail.jpg' },
  { key: 'video', main: '{scheme}://videodelivery.net/{videoId}/thumbnails/thumbnail.jpg' },
])

export const cloudflarestream = defineTable(thumbnails, { hosts: accountHosts })
