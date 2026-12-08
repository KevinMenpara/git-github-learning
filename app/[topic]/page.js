import { notFound } from 'next/navigation';
import TopicPage from '../components/TopicPage';
import { topicById, topics } from '../lib/topics';

export const dynamicParams = false;

export function generateStaticParams() {
  return topics.filter((t) => t.id !== 'intro').map((t) => ({ topic: t.id }));
}

export async function generateMetadata({ params }) {
  const topic = topicById((await params).topic);
  return topic ? { title: topic.label, description: `${topic.label}: ${topic.phase} of the Git & GitHub Path.` } : {};
}

export default async function Topic({ params }) {
  const { topic } = await params;
  if (!topicById(topic) || topic === 'intro') notFound();
  return <TopicPage id={topic} />;
}
