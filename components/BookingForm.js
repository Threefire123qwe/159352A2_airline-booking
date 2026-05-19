"use client";

import { useState } from "react";

export default function BookingForm({ flightId }) {
  const [passengerName, setPassengerName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setIsLoading(true);
    setMessage("");

    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        flightId,
        passengerName,
        email,
      }),
    });

    const data = await response.json();

    if (!data.ok) {
      setMessage(data.message || "Booking failed.");
      setIsLoading(false);
      return;
    }

    window.location.href = `/bookings/confirmation?bookingRef=${data.booking.bookingRef}`;
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium">
          Passenger name
        </label>
        <input
          value={passengerName}
          onChange={(event) => setPassengerName(event.target.value)}
          type="text"
          required
          placeholder="e.g. Alex Chen"
          className="w-full rounded-xl border border-slate-300 px-4 py-3"
        />
      </div>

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

      {message && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {message}
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {isLoading ? "Creating booking..." : "Confirm Booking"}
      </button>
    </form>
  );
}