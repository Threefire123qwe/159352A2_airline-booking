"use client";

import { useState } from "react";

export default function CancelBookingForm({ initialBookingRef = "" }) {
  const [bookingRef, setBookingRef] = useState(initialBookingRef);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setIsLoading(true);
    setMessage("");
    setIsSuccess(false);

    const response = await fetch("/api/bookings", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        bookingRef,
      }),
    });

    const data = await response.json();

    setIsLoading(false);
    setMessage(data.message);
    setIsSuccess(data.ok);

    if (data.ok) {
      setBookingRef("");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium">
          Booking reference
        </label>

        <input
          value={bookingRef}
          onChange={(event) => setBookingRef(event.target.value)}
          type="text"
          required
          placeholder="e.g. DFA-JFBXK3"
          className="w-full rounded-xl border border-slate-300 px-4 py-3 uppercase"
        />
      </div>

      {message && (
        <div
          className={`rounded-xl border p-4 text-sm ${
            isSuccess
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {message}
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="rounded-xl bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {isLoading ? "Cancelling..." : "Cancel Booking"}
      </button>
    </form>
  );
}