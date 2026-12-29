import Link from "next/link";

export default function Page() {
  return (
    <main className="home-shell">
      <section className="home-card">
        <Link className="brand" href="/" aria-label="WaitWise home">
          <span className="brand-mark" aria-hidden="true">
            W
          </span>
          <span>WaitWise</span>
        </Link>
        <div className="home-copy">
          <p className="eyebrow">GOOD FOOD. LESS WAITING.</p>
          <h1>More time around the table.</h1>
          <p>
            Join the WaitWise community and spend less time waiting for your
            next great meal.
          </p>
          <div className="home-actions">
            <Link className="submit-button home-primary" href="/register">
              Create an account
            </Link>
            <Link className="home-secondary" href="/login">
              I already have an account
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}