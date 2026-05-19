"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { formatLocalDateTime, formatDuration } from "@/lib/dateUtils";

const airports = [
    { code: "NZNE", name: "Dairy Flat" },
    { code: "YSSY", name: "Sydney" },
    { code: "NZRO", name: "Rotorua" },
    { code: "NZGB", name: "Claris" },
    { code: "NZCI", name: "Tuuta" },
    { code: "NZTL", name: "Lake Tekapo" },
];

export default function FlightSearch({
    initialFrom = "NZNE",
    initialTo = "YSSY",
    initialDate = "2026-05-29",
}) {
    const router = useRouter();

    const [from, setFrom] = useState(initialFrom);
    const [to, setTo] = useState(initialTo);
    const [date, setDate] = useState(initialDate);
    const [flights, setFlights] = useState([]);
    const [message, setMessage] = useState("Use the search form to find scheduled flights.");
    const [isLoading, setIsLoading] = useState(false);

    async function loadFlights(searchFrom, searchTo, searchDate) {
        setIsLoading(true);
        setMessage("");
        setFlights([]);

        const params = new URLSearchParams();

        if (searchFrom) params.set("from", searchFrom);
        if (searchTo) params.set("to", searchTo);
        if (searchDate) params.set("date", searchDate);

        const response = await fetch(`/api/flights?${params.toString()}`);
        const data = await response.json();

        setIsLoading(false);

        if (!data.ok) {
            setMessage(data.message || "Could not load flights.");
            return;
        }

        setFlights(data.flights);

        if (data.flights.length === 0) {
            setMessage("No scheduled flights found. Try another date or route.");
        }
    }

    async function handleSearch(event) {
        event.preventDefault();

        const params = new URLSearchParams();

        if (from) params.set("from", from);
        if (to) params.set("to", to);
        if (date) params.set("date", date);

        router.push(`/flights?${params.toString()}`);

        await loadFlights(from, to, date);
    }

    useEffect(() => {
        async function initialiseSearch() {
            const params = new URLSearchParams();

            params.set("from", initialFrom);
            params.set("to", initialTo);
            params.set("date", initialDate);

            const queryString = params.toString();

            if (!window.location.search) {
                window.history.replaceState(null, "", `/flights?${queryString}`);
            }

            await loadFlights(initialFrom, initialTo, initialDate);
        }

        initialiseSearch();
    }, []);

    return (
        <>
            <div className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-xl font-semibold">Flight Search</h2>

                <form onSubmit={handleSearch}>
                    <div className="grid gap-4 md:grid-cols-3">
                        <div>
                            <label className="mb-2 block text-sm font-medium">From</label>
                            <select
                                value={from}
                                onChange={(event) => setFrom(event.target.value)}
                                className="w-full rounded-xl border border-slate-300 px-3 py-2"
                            >
                                {airports.map((airport) => (
                                    <option key={airport.code} value={airport.code}>
                                        {airport.code} - {airport.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">To</label>
                            <select
                                value={to}
                                onChange={(event) => setTo(event.target.value)}
                                className="w-full rounded-xl border border-slate-300 px-3 py-2"
                            >
                                {airports.map((airport) => (
                                    <option key={airport.code} value={airport.code}>
                                        {airport.code} - {airport.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">Date</label>
                            <input
                                value={date}
                                onChange={(event) => setDate(event.target.value)}
                                type="date"
                                className="w-full rounded-xl border border-slate-300 px-3 py-2"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="mt-5 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
                    >
                        {isLoading ? "Searching..." : "Search"}
                    </button>
                </form>
            </div>

            {message && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-slate-600">{message}</p>
                </div>
            )}

            <div className="grid gap-5">
                {flights.map((flight) => (
                    <div key={flight._id} className="rounded-2xl bg-white p-6 shadow-sm">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                                <p className="text-sm font-semibold text-blue-600">
                                    {flight.flightNo}
                                </p>
                                <h2 className="mt-1 text-2xl font-bold">
                                    {flight.fromName} → {flight.toName}
                                </h2>
                                <p className="mt-2 text-slate-600">
                                    {flight.from} → {flight.to}
                                </p>
                            </div>

                            <div className="text-right">
                                <p className="text-2xl font-bold">${flight.price}</p>
                                <p className="text-sm text-slate-500">per passenger</p>
                            </div>
                        </div>

                        <div className="mt-5 grid gap-4 md:grid-cols-4">
                            <div>
                                <p className="text-sm text-slate-500">Departure local time ({flight.from})</p>
                                <p className="font-medium">
                                    {formatLocalDateTime(flight.departureTime)}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">Duration</p>
                                <p className="font-medium">
                                    {formatDuration(flight.departureTime, flight.arrivalTime)}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">Arrival local time ({flight.to})</p>
                                <p className="font-medium">
                                    {formatLocalDateTime(flight.arrivalTime)}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">Aircraft</p>
                                <p className="font-medium">
                                    {flight.aircraft} · {flight.capacity} seats
                                </p>

                                <p
                                    className={`mt-1 text-sm font-semibold ${flight.isFull ? "text-red-600" : "text-green-600"
                                        }`}
                                >
                                    {flight.isFull
                                        ? "Full"
                                        : `${flight.seatsAvailable} seats available`}
                                </p>
                            </div>
                        </div>

                        {flight.isFull ? (
                            <button
                                type="button"
                                disabled
                                className="mt-5 inline-block rounded-xl bg-slate-300 px-5 py-3 font-semibold text-slate-600"
                            >
                                Flight full
                            </button>
                        ) : (
                            <a
                                href={`/bookings/new?flightId=${flight._id}&from=${from}&to=${to}&date=${date}`}
                                className="mt-5 inline-block rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700"
                            >
                                Book this flight
                            </a>
                        )}
                    </div>
                ))}
            </div>
        </>
    );
}