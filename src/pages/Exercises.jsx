// Week 14 exercise 2: fetch post #1 when the component mounts
import { useEffect, useState } from 'react';

function PostDetail() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts/1', { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setPost(data);
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message);
      } finally {
        // An aborted request must not end the loading state of the next one.
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    load();
    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return <h2>{post.title}</h2>;
}

function Exercises() {
  return (
    <>
      <h1>Week 14 exercise 2</h1>
      <PostDetail />
    </>
  );
}

export default Exercises;
