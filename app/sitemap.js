import { topicHref, topics } from './lib/topics';
import { siteUrl } from './lib/site';

export const dynamic = 'force-static';

export default function sitemap() {
  return topics.map((t) => ({ url: siteUrl + topicHref(t.id), priority: t.id === 'intro' ? 1 : 0.7 }));
}
