import BookingForm from "@/components/BookingForm";
import { formatLocalDateTime, formatDuration } from "@/lib/dateUtils";
import Breadcrumbs from "@/components/Breadcrumbs";

async function getFlight(flightId) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  const response = await fetch(`${baseUrl}/api/flights?flightId=${flightId}`, {
    cache: "no-store",
  });

  const data = await response.json();

  if (!data.ok || data.flights.length === 0) {
    return null;
  }

  return data.flights[0];
}

export default async function NewBookingPage({ searchParams }) {
  const params = await searchParams;
  const flightId = params.flightId;

  const returnFrom = params.from;
const returnTo = params.to;
const returnDate = params.date;

const returnToFlightsUrl =
  returnFrom && returnTo && returnDate
    ? `/flights?from=${returnFrom}&to=${returnTo}&date=${returnDate}`
    : "/flights";

  const flight = await getFlight(flightId);

  if (!flight) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
        <section className="mx-auto max-w-3xl">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Search Flights", href: returnToFlightsUrl },
              { label: "New Booking" },
            ]}
          />

          <div className="mt-6 rounded-2xl bg-white p-8 shadow-sm">
            <h1 className="text-3xl font-bold">Flight not found</h1>
            <p className="mt-3 text-slate-600">
              Please go back and select another scheduled flight.
            </p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <section className="mx-auto max-w-3xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Search Flights", href: returnToFlightsUrl },
            { label: "New Booking" },
          ]}
        />

        <div className="mt-6 rounded-2xl bg-white p-8 shadow-sm">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-600">
            New Booking
          </p>

          <h1 className="text-3xl font-bold">Book Your Flight</h1>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-sm font-semibold text-blue-600">{flight.flightNo}</p>

            <h2 className="mt-1 text-2xl font-bold">
              {flight.fromName} → {flight.toName}
            </h2>

            <p className="mt-1 text-slate-600">
              {flight.from} → {flight.to}
            </p>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-slate-500">Departure local time ({flight.from})</p>
                <p className="font-medium">{formatLocalDateTime(flight.departureTime)}</p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Arrival local time ({flight.to})</p>
                <p className="font-medium">{formatLocalDateTime(flight.arrivalTime)}</p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Duration</p>
                <p className="font-medium">
                  {formatDuration(flight.departureTime, flight.arrivalTime)}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Aircraft</p>
                <p className="font-medium">
                  {flight.aircraft} · {flight.capacity} seats
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Price</p>
                <p className="font-medium">${flight.price}</p>
              </div>
            </div>
          </div>

          <BookingForm flightId={flight._id} />
        </div>
      </section>
    </main>
  );
}