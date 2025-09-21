import { useLoaderData } from "react-router-dom";

export async function detailsLoader({ params }) {
  const postRes = await fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`);
  const post = await postRes.json();

  const commentsRes = await fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}/comments`);
  const comments = await commentsRes.json();

  return { post, comments };
}

export default function Router() {
  const { post, comments } = useLoaderData();

  return (
     <div className="container mt-4">
      <h2>{post.title}</h2>
      <p>{post.body}</p>

      <h3>Commenti</h3>
      <ul>
        {comments.map((c) => (
          <li key={c.id}>
            <strong>{c.name}</strong> ({c.email})
            <p>{c.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}