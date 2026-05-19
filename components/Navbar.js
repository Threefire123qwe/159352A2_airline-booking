export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <a href="/" className="text-xl font-bold text-slate-900">
          Dairy Flat Air
        </a>

        <nav className="flex flex-wrap gap-3 text-sm font-semibold">
          <a
            href="/flights"
            className="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100"
          >
            Search Flights
          </a>

          <a
            href="/bookings/search"
            className="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100"
          >
            My Bookings
          </a>

          <a
            href="/bookings/cancel"
            className="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100"
          >
            Cancel Booking
          </a>
        </nav>
      </div>
    </header>
  );
}