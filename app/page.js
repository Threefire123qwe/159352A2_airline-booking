export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-3xl bg-white p-10 shadow-sm">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-600">
            Dairy Flat Air
          </p>

          <h1 className="mb-6 max-w-3xl text-5xl font-bold leading-tight">
            Luxury point-to-point flights from Dairy Flat Airport
          </h1>

          <p className="mb-8 max-w-2xl text-lg text-slate-600">
            Search scheduled flights, book a seat, manage your booking, and view
            upcoming passenger flights across New Zealand and Sydney.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="/flights"
              className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Search Flights
            </a>

            <a
              href="/bookings/search"
              className="rounded-xl border border-slate-300 px-5 py-3 font-semibold hover:bg-slate-100"
            >
              Find My Bookings
            </a>

            <a
              href="/bookings/cancel"
              className="rounded-xl border border-slate-300 px-5 py-3 font-semibold hover:bg-slate-100"
            >
              Cancel Booking
            </a>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-blue-600">Prestige route</p>
            <h2 className="mt-2 text-xl font-bold">Dairy Flat → Sydney</h2>
            <p className="mt-3 text-sm text-slate-600">
              Weekly luxury service using the SyberJet SJ30i, with 6 premium seats.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-blue-600">Weekday shuttle</p>
            <h2 className="mt-2 text-xl font-bold">Dairy Flat → Rotorua</h2>
            <p className="mt-3 text-sm text-slate-600">
              Twice-daily weekday shuttle flights operated by Cirrus SF50 jets.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-blue-600">Island & scenic routes</p>
            <h2 className="mt-2 text-xl font-bold">Claris, Tuuta & Tekapo</h2>
            <p className="mt-3 text-sm text-slate-600">
              Scheduled flights to Great Barrier Island, the Chatham Islands, and Lake Tekapo.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}