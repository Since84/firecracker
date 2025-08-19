async function getGames() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
  const res = await fetch(`${apiUrl}/api/games`, { cache: 'no-store' });
  if (!res.ok) return [] as any[];
  return res.json();
}

export default async function GamesPage() {
  const games = await getGames();
  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Games</h1>
      </div>
      <ul className="menu bg-base-200 rounded-box">
        {games.map((g: any) => (
          <li key={g.id}><a>{new Date(g.date).toLocaleString()} vs {g.opponent}</a></li>
        ))}
        {games.length === 0 && <li><span className="opacity-70">No games yet.</span></li>}
      </ul>
    </div>
  );
}
