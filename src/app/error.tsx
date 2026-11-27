"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="container not-found">
      <p className="eyebrow">LET’S TRY THAT AGAIN</p>
      <h1>Something interrupted this page.</h1>
      <p>Please try loading the page again. You can also return to the homepage.</p>
      <div>
        <button className="button" onClick={reset}>
          Try again
        </button>
        <Link className="button button-outline" href="/">
          Back to home
        </Link>
      </div>
    </div>
  );
}
