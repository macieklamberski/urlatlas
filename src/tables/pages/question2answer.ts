import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// Every page loads a script from this folder under the install root, as `qa-global.js`. A category
// is a path of slugs, which a list of questions, unanswered questions or activity ends on.
const pages = urlRows([
  { key: 'asset', main: '{scheme}://{host}{/base*}/qa-content/{file}' },
  {
    key: 'questions',
    main: '{scheme}://{host}{/base*}/questions{/category*}',
    aliases: [
      '{scheme}://{host}{/base*}/feed/questions{/category*}.rss',
      '{scheme}://{host}{/base*}/feed/qa{/category*}.rss',
    ],
  },
  {
    key: 'questions',
    main: '{scheme}://{host}{/base*}/questions',
    aliases: ['{scheme}://{host}{/base*}/feed/questions.rss'],
  },
  {
    key: 'unanswered',
    main: '{scheme}://{host}{/base*}/unanswered{/category*}',
    aliases: ['{scheme}://{host}{/base*}/feed/unanswered{/category*}.rss'],
  },
  {
    key: 'unanswered',
    main: '{scheme}://{host}{/base*}/unanswered',
    aliases: ['{scheme}://{host}{/base*}/feed/unanswered.rss'],
  },
  {
    key: 'activity',
    main: '{scheme}://{host}{/base*}/activity{/category*}',
    aliases: ['{scheme}://{host}{/base*}/feed/activity{/category*}.rss'],
  },
  {
    key: 'activity',
    main: '{scheme}://{host}{/base*}/activity',
    aliases: ['{scheme}://{host}{/base*}/feed/activity.rss'],
  },
  { key: 'questions', main: '{scheme}://{host}{/base*}/categories{/category*}' },
  {
    key: 'hot',
    main: '{scheme}://{host}{/base*}/hot',
    aliases: ['{scheme}://{host}{/base*}/feed/hot.rss'],
  },
  {
    key: 'tag',
    main: '{scheme}://{host}{/base*}/tag/{tag}',
    aliases: ['{scheme}://{host}{/base*}/feed/tag/{tag}.rss'],
  },
  // A site without rewritten URLs writes its paths in the query.
  {
    key: 'questions',
    main: '{scheme}://{host}{/base*}/index.php?qa=questions',
    aliases: ['{scheme}://{host}{/base*}/index.php?qa=feed&qa_1=questions.rss'],
  },
  {
    key: 'unanswered',
    main: '{scheme}://{host}{/base*}/index.php?qa=unanswered',
    aliases: ['{scheme}://{host}{/base*}/index.php?qa=feed&qa_1=unanswered.rss'],
  },
  {
    key: 'activity',
    main: '{scheme}://{host}{/base*}/index.php?qa=activity',
    aliases: ['{scheme}://{host}{/base*}/index.php?qa=feed&qa_1=activity.rss'],
  },
  {
    key: 'hot',
    main: '{scheme}://{host}{/base*}/index.php?qa=hot',
    aliases: ['{scheme}://{host}{/base*}/index.php?qa=feed&qa_1=hot.rss'],
  },
  {
    key: 'tag',
    main: '{scheme}://{host}{/base*}/index.php?qa=tag&qa_1={tag}',
    aliases: ['{scheme}://{host}{/base*}/index.php?qa=feed&qa_1=tag&qa_2={tag}.rss'],
  },
  { key: 'home', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const question2answer = definePageUrls(pages, {
  lenient: { textCase: true, trailingSlash: true },
})
