export default async function Home() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
  let greeting: { message?: string } = {};
  try {
    const res = await fetch(`${apiUrl}/api/greeting`, { cache: "no-store" });
    if (res.ok) greeting = await res.json();
  } catch (e) {
    // ignore network errors in dev when API not running
  }

  return (
    <div className="grid gap-6">
      <div className="hero bg-base-200 rounded-box">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold">Welcome to Firecracker</h1>
            <p className="py-6">
              {greeting.message ?? "Spin up the API to see a greeting here."}
            </p>
            <a href="/" className="btn btn-primary">Explore</a>
          </div>
        </div>
      </div>

      <div className="stats shadow w-full">
        <div className="stat">
          <div className="stat-title">Stack</div>
          <div className="stat-value text-primary">Web</div>
          <div className="stat-desc">Next.js + Tailwind + DaisyUI</div>
        </div>
        <div className="stat">
          <div className="stat-title">API</div>
          <div className="stat-value text-secondary">Express</div>
          <div className="stat-desc">/api/health</div>
        </div>
        <div className="stat">
          <div className="stat-title">Mobile</div>
          <div className="stat-value">Expo</div>
          <div className="stat-desc">NativeWind theme</div>
        </div>
      </div>
    </div>
  );
}
