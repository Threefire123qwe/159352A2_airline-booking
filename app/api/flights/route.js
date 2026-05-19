import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);

        const flightId = searchParams.get("flightId");
        const from = searchParams.get("from");
        const to = searchParams.get("to");
        const date = searchParams.get("date");

        const db = await getDb();

        const query = {
            status: "scheduled",
        };

        if (flightId) {
            query._id = new ObjectId(flightId);
        }

        if (from) {
            query.from = from;
        }

        if (to) {
            query.to = to;
        }

        if (date) {
            query.departureTime = {
                $regex: `^${date}`,
            };
        }

        const flights = await db
            .collection("flights")
            .find(query)
            .sort({ departureTime: 1 })
            .limit(100)
            .toArray();

        const flightsWithAvailability = await Promise.all(
            flights.map(async (flight) => {
                const confirmedBookingCount = await db.collection("bookings").countDocuments({
                    flightId: flight._id.toString(),
                    status: "confirmed",
                });

                const seatsAvailable = flight.capacity - confirmedBookingCount;

                return {
                    ...flight,
                    bookedSeats: confirmedBookingCount,
                    seatsAvailable,
                    isFull: seatsAvailable <= 0,
                };
            })
        );

        return Response.json({
            ok: true,
            flights: flightsWithAvailability,
        });
    } catch (error) {
        return Response.json(
            {
                ok: false,
                message: error.message,
            },
            { status: 500 }
        );
    }
}