// Spinner while loading, message on error.
function Status({ loading, error }) {
  if (loading) return <p role="status"><span className="spinner" aria-hidden="true" /> Loading...</p>;
  if (error) return <p className="error" role="alert">{error}</p>;
  return null;
}

export default Status;
