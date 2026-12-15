import Link from 'next/link';
import { contentComponents } from '../lib/content';
import { neighbours, topicById, topicHref, topics } from '../lib/topics';

/** One topic's content, with its place in the path and previous/next links. */
export default function TopicPage({ id }) {
  const Content = contentComponents[id];
  const topic = topicById(id);
  const { prev, next } = neighbours(id);
  const position = topics.findIndex((t) => t.id === id) + 1;

  return (
    <article>
      <p className="mb-4 text-sm text-gray-500">
        {topic.phase} · Topic {position} of {topics.length}
      </p>
      <Content />
      <nav aria-label="Previous and next topic" className="mt-12 grid gap-4 border-t border-gray-200 pt-6 sm:grid-cols-2">
        {prev ? (
          <Link href={topicHref(prev.id)} className="rounded-lg bg-white p-4 shadow-xs hover:shadow-md transition-shadow">
            <span className="block text-sm text-gray-500">Previous</span>
            <span className="font-semibold text-gray-800">{prev.label}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={topicHref(next.id)} className="rounded-lg bg-white p-4 shadow-xs hover:shadow-md transition-shadow sm:text-right">
            <span className="block text-sm text-gray-500">Next</span>
            <span className="font-semibold text-gray-800">{next.label}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
