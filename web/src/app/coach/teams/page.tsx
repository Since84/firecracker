import Link from 'next/link';

async function getTeams() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
  const res = await fetch(`${apiUrl}/api/teams`, { cache: 'no-store' });
  if (!res.ok) return [] as any[];
  return res.json();
}

export default async function TeamsPage() {
  const teams = await getTeams();
  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Teams</h1>
        <Link href="/coach/teams/new" className="btn btn-primary">New Team</Link>
      </div>
      <ul className="menu bg-base-200 rounded-box">
        {teams.map((t: any) => (
          <li key={t.id}><a>{t.name} · {t.season} {t.division}</a></li>
        ))}
        {teams.length === 0 && <li><span className="opacity-70">No teams yet.</span></li>}
      </ul>
    </div>
  );
}
