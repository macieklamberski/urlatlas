import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/openedition.js'

// Each feed also answers at `backend.html` and at the journal home with `page=backend`. The
// documents feed narrows to one entity, such as an issue, by `identity`, and to one index entry
// by `idcontainer`. The page URL does not say which kind of entity it shows, and an article id
// gives an empty feed, so those two are claimed and never built.
const feeds = feedRows([
  {
    key: 'entity',
    main: '{scheme}://journals.openedition.org/{journal}/backend?format=rssdocuments&identity={entity}',
    aliases: [
      '{scheme}://journals.openedition.org/{journal}/backend.html?format=rssdocuments&identity={entity}',
      '{scheme}://journals.openedition.org/{journal}/?page=backend&format=rssdocuments&identity={entity}',
    ],
  },
  {
    key: 'index-entry',
    main: '{scheme}://journals.openedition.org/{journal}/backend?format=rssdocuments&idcontainer={entry}',
    aliases: [
      '{scheme}://journals.openedition.org/{journal}/backend.html?format=rssdocuments&idcontainer={entry}',
      '{scheme}://journals.openedition.org/{journal}/?page=backend&format=rssdocuments&idcontainer={entry}',
    ],
  },
  {
    key: 'documents',
    main: '{scheme}://journals.openedition.org/{journal}/backend?format=rssdocuments',
    aliases: [
      '{scheme}://journals.openedition.org/{journal}/backend.html?format=rssdocuments',
      '{scheme}://journals.openedition.org/{journal}/?page=backend&format=rssdocuments',
    ],
  },
  {
    key: 'issues',
    main: '{scheme}://journals.openedition.org/{journal}/backend?format=rssnumeros',
    aliases: [
      '{scheme}://journals.openedition.org/{journal}/backend.html?format=rssnumeros',
      '{scheme}://journals.openedition.org/{journal}/?page=backend&format=rssnumeros',
    ],
  },
  {
    key: 'reviews',
    main: '{scheme}://journals.openedition.org/{journal}/backend?format=rssdocuments&type=review',
    aliases: [
      '{scheme}://journals.openedition.org/{journal}/backend.html?format=rssdocuments&type=review',
      '{scheme}://journals.openedition.org/{journal}/?page=backend&format=rssdocuments&type=review',
    ],
  },
])

export const openedition = defineFeedUrls('openedition', feeds, {
  checks,
  lenient: { hostWww: false },
})
