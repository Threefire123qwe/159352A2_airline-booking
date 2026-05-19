"use client";

import { useState } from "react";

import { formatLocalDateTime, formatDuration } from "@/lib/dateUtils";

export default function SearchBookingsForm() {
  const [email, setEmail] = useState("");
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState("");
  const [searched, setSearched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function getFlight(flightId) {
    const response = await fetch(`/api/flights?flightId=${flightId}`);
    const data = await response.json();

    if (!data.ok || data.flights.length === 0) {
      return null;
    }

    return data.flights[0];
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setIsLoading(true);
    setMessage("");
    setResults([]);
    setSearched(false);

    const response = await fetch(`/api/bookings?email=${encodeURIComponent(email)}`);
    const data = await response.json();

    if (!data.ok) {
      setIsLoading(false);
      setSearched(true);
      setMessage(data.message || "Could not load bookings.");
      return;
    }

    const bookingsWithFlights = await Promise.all(
      data.bookings.map(async (booking) => {
        const flight = await getFlight(booking.flightId);

        return {
          booking,
          flight,
        };
      })
    );

    setIsLoading(false);
    setSearched(true);
    setResults(bookingsWithFlights);

    if (bookingsWithFlights.length === 0) {
      setMessage("No confirmed bookings found for this email address.");
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Email address
          </label>

          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            required
            placeholder="e.g. alex@example.com"
            className="w-full rounded-xl border border-slate-300 px-4 py-3"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {isLoading ? "Searching..." : "Search Bookings"}
        </button>
      </form>

      {message && (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="font-semibold">
            {searched ? "Search result" : "Message"}
          </h2>
          <p className="mt-2 text-sm text-slate-600">{message}</p>
        </div>
      )}

      {results.length > 0 && (
        <div className="mt-8 space-y-5">
          <div>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold">Your booked flights</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Only confirmed bookings are shown.
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="font-medium text-slate-500">Email searched:</span>
                <span className="font-semibold text-slate-900">
                  {results[0].booking.email}
                </span>
              </div>
            </div>
          </div>

          {results.map(({ booking, flight }) => (
            <div
              key={booking._id}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-blue-600">
                    {booking.bookingRef}
                  </p>

                  <h3 className="mt-1 text-xl font-bold">
                    {flight
                      ? `${flight.fromName} → ${flight.toName}`
                      : "Unknown flight"}
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center gap-3">
  <div className="inline-flex items-center rounded-full bg-slate-50 px-3 py-1 text-sm font-medium text-slate-700 ring-1 ring-slate-200">
    Passenger: <span className="ml-1 font-semibold text-slate-900">{booking.passengerName}</span>
  </div>

  <span className="inline-flex items-center rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-green-700 ring-1 ring-green-100">
    confirmed
  </span>
</div>
                </div>

                {flight && (
                  <div className="text-right">
                    <p className="text-xl font-bold">${flight.price}</p>
                    <p className="text-sm text-slate-500">total price</p>
                  </div>
                )}
              </div>

              {flight && (
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-slate-500">Flight</p>
                    <p className="font-medium">
                      {flight.flightNo} · {flight.from} → {flight.to}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Aircraft</p>
                    <p className="font-medium">{flight.aircraft}</p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">
                      Departure local time ({flight.from})
                    </p>
                    <p className="font-medium">
                      {formatLocalDateTime(flight.departureTime)}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">
                      Arrival local time ({flight.to})
                    </p>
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
                </div>
              )}

              <a
                href={`/bookings/cancel?bookingRef=${booking.bookingRef}`}
                className="mt-5 inline-block rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
              >
                Cancel this booking
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}