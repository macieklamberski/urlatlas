import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

export const hosts = { exact: ['arxiv.org', 'www.arxiv.org', 'export.arxiv.org', 'rss.arxiv.org'] }

export const checks = { authorId: dotlessRegex }

// A feed can join categories with a plus, and a page of several answers 400.
const categoryRegex = /^[^+]+$/

// An author is named as `zhu_c_1` or by an ORCID iD, and neither holds a dot.
const pages = urlRows([
  {
    key: 'category',
    main: '{scheme}://arxiv.org/list/{category}/recent',
    aliases: [
      '{scheme}://arxiv.org/list/{category}{/tail*}',
      '{scheme}://arxiv.org/archive/{category}',
      '{scheme}://arxiv.org/catchup/{category}{/tail*}',
      '{scheme}://arxiv.org/rss/{category}',
      '{scheme}://export.arxiv.org/list/{category}{/tail*}',
      '{scheme}://export.arxiv.org/rss/{category}',
      '{scheme}://rss.arxiv.org/rss/{category}',
      '{scheme}://rss.arxiv.org/atom/{category}',
    ],
    checks: { category: categoryRegex },
  },
  {
    key: 'author',
    main: '{scheme}://arxiv.org/a/{authorId}',
    aliases: [
      '{scheme}://arxiv.org/a/{authorId}.html',
      '{scheme}://arxiv.org/a/{authorId}.atom',
      '{scheme}://arxiv.org/a/{authorId}.atom2',
    ],
  },
])

export const arxiv = definePageUrls(pages, { hosts, checks, lenient: { trailingSlash: true } })
