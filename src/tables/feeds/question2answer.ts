import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A site runs on its own domain, so its feeds are built here but not claimed. The home page lists
// what `qa` holds: questions and the answers they got. A site without rewritten URLs writes each
// path behind `index.php`, or in its query.
const feeds = feedRows([
  {
    key: 'qa',
    main: '{scheme}://{host}{/base*}/feed/qa{/category*}.rss',
    aliases: ['{scheme}://{host}{/base*}/index.php/feed/qa{/category*}.rss'],
  },
  {
    key: 'questions',
    main: '{scheme}://{host}{/base*}/feed/questions{/category*}.rss',
    aliases: ['{scheme}://{host}{/base*}/index.php/feed/questions{/category*}.rss'],
  },
  {
    key: 'unanswered',
    main: '{scheme}://{host}{/base*}/feed/unanswered{/category*}.rss',
    aliases: ['{scheme}://{host}{/base*}/index.php/feed/unanswered{/category*}.rss'],
  },
  {
    key: 'activity',
    main: '{scheme}://{host}{/base*}/feed/activity{/category*}.rss',
    aliases: ['{scheme}://{host}{/base*}/index.php/feed/activity{/category*}.rss'],
  },
  {
    key: 'qa',
    main: '{scheme}://{host}{/base*}/feed/qa.rss',
    aliases: [
      '{scheme}://{host}{/base*}/index.php/feed/qa.rss',
      '{scheme}://{host}{/base*}/index.php?qa=feed&qa_1=qa.rss',
    ],
  },
  {
    key: 'questions',
    main: '{scheme}://{host}{/base*}/feed/questions.rss',
    aliases: [
      '{scheme}://{host}{/base*}/index.php/feed/questions.rss',
      '{scheme}://{host}{/base*}/index.php?qa=feed&qa_1=questions.rss',
    ],
  },
  {
    key: 'answers',
    main: '{scheme}://{host}{/base*}/feed/answers.rss',
    aliases: [
      '{scheme}://{host}{/base*}/index.php/feed/answers.rss',
      '{scheme}://{host}{/base*}/index.php?qa=feed&qa_1=answers.rss',
    ],
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/feed/comments.rss',
    aliases: [
      '{scheme}://{host}{/base*}/index.php/feed/comments.rss',
      '{scheme}://{host}{/base*}/index.php?qa=feed&qa_1=comments.rss',
    ],
  },
  {
    key: 'unanswered',
    main: '{scheme}://{host}{/base*}/feed/unanswered.rss',
    aliases: [
      '{scheme}://{host}{/base*}/index.php/feed/unanswered.rss',
      '{scheme}://{host}{/base*}/index.php?qa=feed&qa_1=unanswered.rss',
    ],
  },
  {
    key: 'activity',
    main: '{scheme}://{host}{/base*}/feed/activity.rss',
    aliases: [
      '{scheme}://{host}{/base*}/index.php/feed/activity.rss',
      '{scheme}://{host}{/base*}/index.php?qa=feed&qa_1=activity.rss',
    ],
  },
  {
    key: 'hot',
    main: '{scheme}://{host}{/base*}/feed/hot.rss',
    aliases: [
      '{scheme}://{host}{/base*}/index.php/feed/hot.rss',
      '{scheme}://{host}{/base*}/index.php?qa=feed&qa_1=hot.rss',
    ],
  },
  {
    key: 'tag',
    main: '{scheme}://{host}{/base*}/feed/tag/{tag}.rss',
    aliases: [
      '{scheme}://{host}{/base*}/index.php/feed/tag/{tag}.rss',
      '{scheme}://{host}{/base*}/index.php?qa=feed&qa_1=tag&qa_2={tag}.rss',
    ],
  },
])

export const question2answer = defineFeedUrls('question2answer', feeds)
