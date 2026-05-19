import { formatLocalDateTime, formatDuration } from "@/lib/dateUtils";
import Breadcrumbs from "@/components/Breadcrumbs";

async function getBooking(bookingRef) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  const response = await fetch(
    `${baseUrl}/api/bookings?bookingRef=${bookingRef}`,
    { cache: "no-store" }
  );

  const data = await response.json();

  if (!data.ok || data.bookings.length === 0) {
    return null;
  }

  return data.bookings[0];
}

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

export default async function ConfirmationPage({ searchParams }) {
  const params = await searchParams;
  const bookingRef = params.bookingRef;

  const booking = await getBooking(bookingRef);

  if (!booking) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
        <section className="mx-auto max-w-3xl">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Search Flights", href: "/flights" },
              { label: "Invoice" },
            ]}
          />

          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h1 className="text-3xl font-bold">Booking not found</h1>
            <p className="mt-3 text-slate-600">
              We could not find a confirmed booking with this reference.
            </p>
            <a
              href="/flights"
              className="mt-6 inline-block rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Search flights again
            </a>
          </div>
        </section>
      </main>
    );
  }

  const flight = await getFlight(booking.flightId);

  if (!flight) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
        <section className="mx-auto max-w-3xl">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Search Flights", href: "/flights" },
              { label: "Invoice" },
            ]}
          />

          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h1 className="text-3xl font-bold">Flight not found</h1>
            <p className="mt-3 text-slate-600">
              The booking exists, but the related flight could not be found.
            </p>
            <a
              href="/flights"
              className="mt-6 inline-block rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Search flights again
            </a>
          </div>
        </section>
      </main>
    );
  }

  const returnDate = flight.departureTime.slice(0, 10);

  const returnToFlightsUrl = `/flights?from=${flight.from}&to=${flight.to}&date=${returnDate}`;

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <section className="mx-auto max-w-3xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Search Flights", href: returnToFlightsUrl },
            { label: "Invoice" },
          ]}
        />
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-green-600">
            Booking Confirmed
          </p>

          <h1 className="text-3xl font-bold">Invoice</h1>

          <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 p-5">
            <p className="text-sm text-slate-600">Booking reference</p>
            <p className="text-2xl font-bold">{booking.bookingRef}</p>
          </div>

          <div className="mt-6 grid gap-4 rounded-2xl border border-slate-200 p-5 md:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500">Passenger</p>
              <p className="font-medium">{booking.passengerName}</p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Email</p>
              <p className="font-medium">{booking.email}</p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Flight</p>
              <p className="font-medium">
                {flight.flightNo} · {flight.fromName} → {flight.toName}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Aircraft</p>
              <p className="font-medium">{flight.aircraft}</p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Departure local time ({flight.from})</p>
              <p className="font-medium">
                {formatLocalDateTime(flight.departureTime)}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Arrival local time ({flight.to})</p>
              <p className="font-medium">
                {formatLocalDateTime(flight.arrivalTime)}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Duration</p>
              <p className="font-medium">
                {formatDuration(flight.departureTime, flight.arrivalTime)}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Status</p>
              <p className="font-medium">{booking.status}</p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Total price</p>
              <p className="text-xl font-bold">${flight.price}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={returnToFlightsUrl}
              className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Book another flight
            </a>

            <a
              href="/"
              className="rounded-xl border border-slate-300 px-5 py-3 font-semibold hover:bg-slate-100"
            >
              Back to home
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}