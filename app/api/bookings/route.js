import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";

function makeBookingRef() {
  return "DFA-" + Math.random().toString(36).substring(2, 8).toUpperCase();
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const bookingRef = searchParams.get("bookingRef");
    const email = searchParams.get("email");

    const db = await getDb();

    let query = { status: "confirmed" };

    if (bookingRef) {
      query.bookingRef = bookingRef.toUpperCase();
    }

    if (email) {
      query.email = email.toLowerCase();
    }

    const bookings = await db.collection("bookings").find(query).toArray();

    return Response.json({
      ok: true,
      bookings,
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

export async function POST(request) {
  try {
    const body = await request.json();

    const { flightId, passengerName, email } = body;

    if (!flightId || !passengerName || !email) {
      return Response.json(
        { ok: false, message: "Missing required booking information." },
        { status: 400 }
      );
    }

    const db = await getDb();

    const flight = await db.collection("flights").findOne({
      _id: new ObjectId(flightId),
      status: "scheduled",
    });

    if (!flight) {
      return Response.json(
        { ok: false, message: "Selected flight was not found." },
        { status: 404 }
      );
    }

    const confirmedBookingCount = await db.collection("bookings").countDocuments({
      flightId,
      status: "confirmed",
    });

    if (confirmedBookingCount >= flight.capacity) {
      return Response.json(
        { ok: false, message: "This flight is full. Please choose another flight." },
        { status: 409 }
      );
    }

    const booking = {
      bookingRef: makeBookingRef(),
      flightId,
      passengerName,
      email: email.toLowerCase(),
      status: "confirmed",
      createdAt: new Date(),
    };

    await db.collection("bookings").insertOne(booking);

    return Response.json({
      ok: true,
      booking,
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

export async function PATCH(request) {
  try {
    const body = await request.json();
    const { bookingRef } = body;

    if (!bookingRef) {
      return Response.json(
        { ok: false, message: "Booking reference is required." },
        { status: 400 }
      );
    }

    const db = await getDb();

    const result = await db.collection("bookings").updateOne(
      {
        bookingRef: bookingRef.toUpperCase(),
        status: "confirmed",
      },
      {
        $set: {
          status: "cancelled",
          cancelledAt: new Date(),
        },
      }
    );

    if (result.matchedCount === 0) {
      return Response.json(
        {
          ok: false,
          message: "No confirmed booking found with this reference.",
        },
        { status: 404 }
      );
    }

    return Response.json({
      ok: true,
      message: "Booking cancelled successfully.",
      bookingRef: bookingRef.toUpperCase(),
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