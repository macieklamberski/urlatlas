import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// A profile sits at `/@{username}`, at `/{username}` and at `/users/{username}`, with or without a
// trailing slash. The feed takes the name without the `@`.
const pages = urlRows([
  {
    key: 'user',
    main: '{scheme}://{host}/users/{username}',
    aliases: ['{scheme}://{host}/users/{username}.atom'],
  },
  { key: 'user', main: '{scheme}://{host}/@{username}' },
  { key: 'user', main: '{scheme}://{host}/{username}' },
])

export const pixelfed = definePageUrls(pages, { lenient: { trailingSlash: true, textCase: true } })
