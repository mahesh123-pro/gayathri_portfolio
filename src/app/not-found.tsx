import Link from "next/link";
export default function NotFound() {
  return (
    <div className="container not-found">
      <p className="eyebrow">404 / A SMALL DETOUR</p>
      <h1>This page took a different path.</h1>
      <p>
        There’s still plenty to explore. Head back to the portfolio or take a look at the selected
        projects.
      </p>
      <div>
        <Link className="button" href="/">
          Back to home
        </Link>
        <Link className="button button-outline" href="/projects">
          Explore projects
        </Link>
      </div>
    </div>
  );
}
