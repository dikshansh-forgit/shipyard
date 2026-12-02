"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="container">
      <div className="status">
        <p>Something went wrong loading this page.</p>
        <button type="button" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </main>
  );
}