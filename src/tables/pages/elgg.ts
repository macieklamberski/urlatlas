import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// A section is a plugin's folder, as `blog`, `bookmarks`, `discussion` or `file`. A group and an
// entry write a name behind their id.
const pages = urlRows([
  { key: 'activity', main: '{scheme}://{host}{/base*}/activity' },
  { key: 'group', main: '{scheme}://{host}{/base*}/groups/profile/{groupId}{/tail*}' },
  { key: 'profile', main: '{scheme}://{host}{/base*}/profile/{username}{/tail*}' },
  { key: 'friends', main: '{scheme}://{host}{/base*}/friends/{username}' },
  { key: 'section', main: '{scheme}://{host}{/base*}/{section}/all' },
  { key: 'user-section', main: '{scheme}://{host}{/base*}/{section}/owner/{username}{/tail*}' },
  { key: 'group-section', main: '{scheme}://{host}{/base*}/{section}/group/{groupId}{/tail*}' },
  { key: 'entry', main: '{scheme}://{host}{/base*}/{section}/view/{entryId}{/tail*}' },
  { key: 'home', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const elgg = definePageUrls(pages, {
  checks: { groupId: digitsRegex, entryId: digitsRegex },
  lenient: { textCase: true },
})
