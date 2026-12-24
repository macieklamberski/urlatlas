import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// The poster lives on the partner's API host, as its player does. `cdnapisec` answers an empty
// page for a partner of the Canadian host, so a build writes `cdnapisec` unless it selects the `ca`
// variant. An entry that needs a session token needs it for the poster too.
const thumbnails = urlRows([
  {
    key: 'entry',
    variant: 'saas',
    main: '{scheme}://cdnapisec.kaltura.com/p/{partner}/thumbnail/entry_id/{entryId}/width/640',
  },
  {
    key: 'entry',
    variant: 'ca',
    main: '{scheme}://api.ca.kaltura.com/p/{partner}/thumbnail/entry_id/{entryId}/width/640',
  },
])

export const kaltura = defineTable(thumbnails)
