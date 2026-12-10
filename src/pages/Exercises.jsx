// Week 14 practice exercises. Exercise 2 is the PostDetail component.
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
  return <blockquote>{post.title}</blockquote>;
}

const codeExample = `const res = await fetch('/api/data');
console.log(res.status);                      // e.g. 200, 404, 500
console.log(res.headers.get('content-type')); // e.g. "application/json"
if (!res.ok) throw new Error(\`HTTP error: \${res.status}\`);
const data = await res.json();`;

function Exercises() {
  return (
    <>
      <h1>Week 14 exercises</h1>

      <h2>Exercise 1: Why can't the useEffect callback be async?</h2>
      <p>An async function returns a Promise. React expects the effect to return nothing or a cleanup function, so with a Promise your cleanup never runs. Define an inner async function and call it inside the effect.</p>

      <h2>Exercise 2: Fetch post #1 and show its title</h2>
      <p>The title below comes from JSONPlaceholder, a test API, so it is placeholder Latin text.</p>
      <PostDetail />

      <h2>Exercise 3: JSON.parse(text) vs response.json()</h2>
      <p><code>response.json()</code> reads the response body and parses it as JSON, and returns a Promise. <code>JSON.parse(text)</code> synchronously parses a string you already have.</p>

      <h2>Exercise 4: Check the status code and content type</h2>
      <pre>{codeExample}</pre>
    </>
  );
}

export default Exercises;
