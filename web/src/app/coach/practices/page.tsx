async function getPlans() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
  const res = await fetch(`${apiUrl}/api/practice-plans`, { cache: 'no-store' });
  if (!res.ok) return [] as any[];
  return res.json();
}

export default async function PracticesPage() {
  const plans = await getPlans();
  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Practice Plans</h1>
      </div>
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr><th>Title</th><th>Date</th><th>Duration</th><th>Segments</th></tr>
          </thead>
          <tbody>
            {plans.map((p: any) => (
              <tr key={p.id}>
                <td>{p.title}</td>
                <td>{new Date(p.date).toLocaleString()}</td>
                <td>{p.durationMins}m</td>
                <td>{p.segments?.length ?? 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {plans.length === 0 && <div className="opacity-70">No practice plans yet.</div>}
      </div>
    </div>
  );
}
