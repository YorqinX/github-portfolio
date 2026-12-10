# Week 14 (Monday class): practice exercises

## Exercise 1
**Why can't you mark the useEffect callback itself as async?**

An async function implicitly returns a Promise. React expects the effect callback to return either nothing (`undefined`) or a cleanup function. A returned Promise is not used as cleanup (React warns about it in development), so your cleanup never runs, which can cause leaks and stale updates. The fix is to define an inner async function and call it inside the effect.

## Exercise 2
**Fetch post #1 from JSONPlaceholder on mount and show the title or an error.**

See [`src/pages/Exercises.jsx`](src/pages/Exercises.jsx).

## Exercise 3
**What is the difference between `JSON.parse(text)` and `response.json()`?**

`response.json()` is a Fetch API method that reads the response body stream and parses it as JSON. It returns a Promise. `JSON.parse(text)` is a synchronous method that parses a string you already have in memory. In a fetch workflow, use `await res.json()`.

## Exercise 4
**The fetch succeeds but the data looks wrong. How do you check the status code and content type?**

```js
const res = await fetch('/api/data');
console.log(res.status);                      // e.g. 200, 404, 500
console.log(res.headers.get('content-type')); // e.g. "application/json"
if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
const data = await res.json();
```
