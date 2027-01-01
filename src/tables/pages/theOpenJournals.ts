import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['joss.theoj.org', 'jose.theoj.org'] }

// A list page answers its feed under its own path with `.atom` behind it.
const pages = urlRows([
  {
    key: 'author',
    main: '{scheme}://{host}/papers/by/{author}',
    aliases: ['{scheme}://{host}/papers/by/{author}.atom'],
  },
  {
    key: 'tag',
    main: '{scheme}://{host}/papers/tagged/{tag}',
    aliases: ['{scheme}://{host}/papers/tagged/{tag}.atom'],
  },
  {
    key: 'language',
    main: '{scheme}://{host}/papers/in/{language}',
    aliases: ['{scheme}://{host}/papers/in/{language}.atom'],
  },
  {
    key: 'reviewer',
    main: '{scheme}://{host}/papers/reviewed_by/{reviewer}',
    aliases: ['{scheme}://{host}/papers/reviewed_by/{reviewer}.atom'],
  },
  {
    key: 'editor',
    main: '{scheme}://{host}/papers/edited_by/{editor}',
    aliases: ['{scheme}://{host}/papers/edited_by/{editor}.atom'],
  },
  {
    key: 'published',
    main: '{scheme}://{host}/papers/published',
    aliases: ['{scheme}://{host}/papers/published.atom'],
  },
  {
    key: 'active',
    main: '{scheme}://{host}/papers/active',
    aliases: ['{scheme}://{host}/papers/active.atom'],
  },
  {
    key: 'papers',
    main: '{scheme}://{host}/papers',
    aliases: ['{scheme}://{host}/papers.atom'],
  },
  { key: 'journal', main: '{scheme}://{host}{/tail*}' },
])

export const theOpenJournals = definePageUrls(pages, { hosts, lenient: { trailingSlash: true } })
