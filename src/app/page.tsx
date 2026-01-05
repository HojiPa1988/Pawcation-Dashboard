export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 py-3 bg-white shadow-sm">
        <h1 className="text-lg font-semibold">Pawcation Dashboard</h1>
        <button className="rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-white">
          Sign In
        </button>
      </header>

      {/* Content */}
      <div className="px-4 py-4 space-y-4">
        {/* Stats cards */}
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">Total Bookings</p>
            <p className="mt-1 text-2xl font-semibold">128</p>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">Active Pets</p>
            <p className="mt-1 text-2xl font-semibold">24</p>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">Occupancy</p>
            <p className="mt-1 text-2xl font-semibold">78%</p>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">Revenue (month)</p>
            <p className="mt-1 text-2xl font-semibold">$4,320</p>
          </div>
        </section>

        {/* Recent bookings */}
        <section className="rounded-xl bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold">Recent Bookings</h2>
          <ul className="mt-3 space-y-3 text-sm">
            <li className="flex items-center justify-between">
              <span className="font-medium">Bella</span>
              <span className="text-xs text-slate-500">Check‑in today</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="font-medium">Max</span>
              <span className="text-xs text-slate-500">2 nights</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="font-medium">Luna</span>
              <span className="text-xs text-slate-500">Checkout tomorrow</span>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
