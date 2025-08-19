export default function NewTeamPage() {
  return (
    <form action={async (formData: FormData) => {
      'use server';
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
      const name = String(formData.get('name') || '').trim();
      const season = Number(formData.get('season') || new Date().getFullYear());
      const division = String(formData.get('division') || '8U');
      if (!name) return;
      await fetch(`${apiUrl}/api/teams`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, season, division }) });
    }} className="grid gap-4 max-w-md">
      <h1 className="text-2xl font-bold">New Team</h1>
      <input name="name" placeholder="Team Name" className="input input-bordered" required />
      <input name="season" type="number" defaultValue={new Date().getFullYear()} className="input input-bordered" />
      <select name="division" className="select select-bordered" defaultValue="8U">
        <option>6U</option>
        <option>8U</option>
        <option>10U</option>
        <option>12U</option>
      </select>
      <button className="btn btn-primary" type="submit">Create</button>
    </form>
  );
}
