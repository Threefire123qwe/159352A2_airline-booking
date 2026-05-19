import FlightSearch from "@/components/FlightSearch";
import Breadcrumbs from "@/components/Breadcrumbs";

export default async function FlightsPage({ searchParams }) {
  const params = await searchParams;

  const initialFrom = params.from || "NZNE";
  const initialTo = params.to || "YSSY";
  const initialDate = params.date || "2026-05-29";

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <section className="mx-auto max-w-6xl">
        <div className="mb-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Search Flights" },
            ]}
          />

          <h1 className="mt-4 text-4xl font-bold">Search Flights</h1>

          <p className="mt-3 text-slate-600">
            Search scheduled flights from Dairy Flat Airport.
          </p>

          <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50 p-5 text-sm text-blue-950">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold">Search tips</p>
                <p className="mt-1 text-blue-800">
                  Some routes only operate on selected days.
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-xl bg-white p-3 shadow-sm">
                <p className="font-semibold">Sydney</p>
                <p className="mt-1 text-blue-800">
                  Fri from Dairy Flat · Sun return
                </p>
              </div>

              <div className="rounded-xl bg-white p-3 shadow-sm">
                <p className="font-semibold">Rotorua</p>
                <p className="mt-1 text-blue-800">
                  Weekdays · two return services daily
                </p>
              </div>

              <div className="rounded-xl bg-white p-3 shadow-sm">
                <p className="font-semibold">Claris</p>
                <p className="mt-1 text-blue-800">
                  Mon/Wed/Fri from Dairy Flat · Tue/Thu/Sat return
                </p>
              </div>

              <div className="rounded-xl bg-white p-3 shadow-sm">
                <p className="font-semibold">Tuuta</p>
                <p className="mt-1 text-blue-800">
                  Tue/Fri from Dairy Flat · Wed/Sat return
                </p>
              </div>

              <div className="rounded-xl bg-white p-3 shadow-sm">
                <p className="font-semibold">Lake Tekapo</p>
                <p className="mt-1 text-blue-800">
                  Mon from Dairy Flat · Tue return
                </p>
              </div>
            </div>
          </div>
        </div>

        <FlightSearch
          initialFrom={initialFrom}
          initialTo={initialTo}
          initialDate={initialDate}
        />
      </section>
    </main>
  );
}