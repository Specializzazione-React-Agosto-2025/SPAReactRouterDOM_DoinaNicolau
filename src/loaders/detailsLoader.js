export async function detailsLoader({ params }) {
  const postRes = await fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`);
  if (!postRes.ok) throw new Error("Failed to fetch post");
  const post = await postRes.json();

  const commentsRes = await fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}/comments`);
  if (!commentsRes.ok) throw new Error("Failed to fetch comments");
  const comments = await commentsRes.json();

  return { post, comments };
}
