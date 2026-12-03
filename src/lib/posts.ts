import { getCollection, type CollectionEntry } from 'astro:content';

async function getPosts(): Promise<CollectionEntry<'posts'>[]> {
  const posts = await getCollection('posts');
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getListedPosts(): Promise<CollectionEntry<'posts'>[]> {
  const posts = await getPosts();
  return posts.filter((post) => import.meta.env.DEV || !post.data.draft);
}

export async function getAllPosts(): Promise<CollectionEntry<'posts'>[]> {
  return getPosts();
}

export function formatPostDate(date: Date) {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
