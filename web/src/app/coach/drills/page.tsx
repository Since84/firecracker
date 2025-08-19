async function getDrills() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
  const res = await fetch(`${apiUrl}/api/drills`, { cache: 'no-store' });
  if (!res.ok) return [] as any[];
  return res.json();
}

export default async function DrillsPage() {
  const drills = await getDrills();
  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Drills</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {drills.map((d: any) => (
          <div key={d.id} className="card bg-base-200">
            <div className="card-body">
              <h2 className="card-title">{d.name}</h2>
              <p className="opacity-80">{d.description}</p>
              {d.videoUrl && <a className="link link-primary" href={d.videoUrl} target="_blank">Video</a>}
            </div>
          </div>
        ))}
        {drills.length === 0 && <div className="opacity-70">No drills yet.</div>}
      </div>
    </div>
  );
}
