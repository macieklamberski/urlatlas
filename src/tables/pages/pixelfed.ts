import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// A profile sits at `/{username}` and at `/users/{username}`, with or without a trailing slash.
const pages = urlRows([
  {
    key: 'user',
    main: '{scheme}://{host}/users/{username}',
    aliases: ['{scheme}://{host}/users/{username}.atom'],
  },
  { key: 'user', main: '{scheme}://{host}/{username}' },
])

export const pixelfed = definePageUrls(pages, { lenient: { trailingSlash: true, textCase: true } })
