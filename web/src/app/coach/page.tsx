import Link from 'next/link';

export default function CoachHome() {
  return (
    <div className="grid gap-4">
      <h1 className="text-3xl font-bold">Coach Suite</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Link href="/coach/teams" className="card bg-base-200 shadow">
          <div className="card-body"><h2 className="card-title">Teams</h2><p>Create and manage teams & rosters.</p></div>
        </Link>
        <Link href="/coach/drills" className="card bg-base-200 shadow">
          <div className="card-body"><h2 className="card-title">Drills</h2><p>Build a drill library with videos.</p></div>
        </Link>
        <Link href="/coach/practices" className="card bg-base-200 shadow">
          <div className="card-body"><h2 className="card-title">Practice Plans</h2><p>Plan team and station-based segments.</p></div>
        </Link>
        <Link href="/coach/games" className="card bg-base-200 shadow">
          <div className="card-body"><h2 className="card-title">Games</h2><p>Plan lineups, positions, and track stats.</p></div>
        </Link>
      </div>
    </div>
  );
}
