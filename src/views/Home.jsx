
import { useLoaderData, Link } from "react-router-dom";

export async function postsLoader() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
}


export default function Home(){

    const posts = useLoaderData();

    return(
    <div className="container mt-4">
      <h1>Homepage</h1>
      <div className="row">
        {posts.map((post) => (
          <div key={post.id} className="col-4 mb-3">
            <div className="card p-3">
              <h5>{post.title}</h5>
              <Link to={`/details/${post.id}`} className="btn btn-primary mt-2">
                Vai al dettaglio
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}