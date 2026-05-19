import { getDb } from "@/lib/mongodb";

const AIRPORTS = {
  NZNE: "Dairy Flat",
  YSSY: "Sydney",
  NZRO: "Rotorua",
  NZGB: "Claris",
  NZCI: "Tuuta",
  NZTL: "Lake Tekapo",
};

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function makeDateTime(baseDate, time, offset) {
  const year = baseDate.getFullYear();
  const month = String(baseDate.getMonth() + 1).padStart(2, "0");
  const day = String(baseDate.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}T${time}:00${offset}`;
}

function createFlight({
  flightNo,
  from,
  to,
  date,
  departureTime,
  arrivalDate,
  arrivalTime,
  departureOffset = "+12:00",
  arrivalOffset = "+12:00",
  aircraft,
  capacity,
  price,
}) {
  return {
    flightNo,
    from,
    to,
    fromName: AIRPORTS[from],
    toName: AIRPORTS[to],
    departureTime: makeDateTime(date, departureTime, departureOffset),
    arrivalTime: makeDateTime(arrivalDate || date, arrivalTime, arrivalOffset),
    aircraft,
    capacity,
    price,
    status: "scheduled",
    createdAt: new Date(),
  };
}

function generateFlights() {
  const flights = [];

  // Start from Monday 25 May.
  // const startMonday = new Date("2026-05-25T00:00:00+12:00");
  const startMonday = new Date(2026, 4, 25);

  for (let week = 0; week < 8; week++) {
    const monday = addDays(startMonday, week * 7);
    const tuesday = addDays(monday, 1);
    const wednesday = addDays(monday, 2);
    const thursday = addDays(monday, 3);
    const friday = addDays(monday, 4);
    const saturday = addDays(monday, 5);
    const sunday = addDays(monday, 6);

    const weekCode = String(week + 1).padStart(2, "0");

    // Sydney prestige service, SyberJet SJ30i, 6 seats.
    flights.push(
      createFlight({
        flightNo: `DF1${weekCode}A`,
        from: "NZNE",
        to: "YSSY",
        date: friday,
        departureTime: "10:00",
        arrivalTime: "11:50",
        departureOffset: "+12:00",
        arrivalOffset: "+10:00",
        aircraft: "SyberJet SJ30i",
        capacity: 6,
        price: 899,
      })
    );

    flights.push(
      createFlight({
        flightNo: `DF1${weekCode}B`,
        from: "YSSY",
        to: "NZNE",
        date: sunday,
        departureTime: "15:00",
        arrivalTime: "20:30",
        departureOffset: "+10:00",
        arrivalOffset: "+12:00",
        aircraft: "SyberJet SJ30i",
        capacity: 6,
        price: 899,
      })
    );

    // Rotorua shuttle, twice every weekday.
    const weekdays = [monday, tuesday, wednesday, thursday, friday];

    weekdays.forEach((day, index) => {
      const dayCode = String(index + 1);

      flights.push(
        createFlight({
          flightNo: `DF2${weekCode}${dayCode}A`,
          from: "NZNE",
          to: "NZRO",
          date: day,
          departureTime: "07:30",
          arrivalTime: "08:20",
          aircraft: "Cirrus SF50",
          capacity: 4,
          price: 199,
        })
      );

      flights.push(
        createFlight({
          flightNo: `DF2${weekCode}${dayCode}B`,
          from: "NZRO",
          to: "NZNE",
          date: day,
          departureTime: "08:50",
          arrivalTime: "09:45",
          aircraft: "Cirrus SF50",
          capacity: 4,
          price: 199,
        })
      );

      flights.push(
        createFlight({
          flightNo: `DF2${weekCode}${dayCode}C`,
          from: "NZNE",
          to: "NZRO",
          date: day,
          departureTime: "16:30",
          arrivalTime: "17:20",
          aircraft: "Cirrus SF50",
          capacity: 4,
          price: 199,
        })
      );

      flights.push(
        createFlight({
          flightNo: `DF2${weekCode}${dayCode}D`,
          from: "NZRO",
          to: "NZNE",
          date: day,
          departureTime: "18:00",
          arrivalTime: "18:55",
          aircraft: "Cirrus SF50",
          capacity: 4,
          price: 199,
        })
      );
    });

    // Great Barrier Island / Claris service.
    [monday, wednesday, friday].forEach((day, index) => {
      flights.push(
        createFlight({
          flightNo: `DF3${weekCode}${index + 1}A`,
          from: "NZNE",
          to: "NZGB",
          date: day,
          departureTime: "09:00",
          arrivalTime: "09:35",
          aircraft: "Cirrus SF50",
          capacity: 4,
          price: 149,
        })
      );
    });

    [tuesday, thursday, saturday].forEach((day, index) => {
      flights.push(
        createFlight({
          flightNo: `DF3${weekCode}${index + 1}B`,
          from: "NZGB",
          to: "NZNE",
          date: day,
          departureTime: "09:30",
          arrivalTime: "10:10",
          aircraft: "Cirrus SF50",
          capacity: 4,
          price: 149,
        })
      );
    });

    // Chatham Islands / Tuuta service. Chatham timezone is +12:45.
    [tuesday, friday].forEach((day, index) => {
      flights.push(
        createFlight({
          flightNo: `DF4${weekCode}${index + 1}A`,
          from: "NZNE",
          to: "NZCI",
          date: day,
          departureTime: "08:30",
          arrivalTime: "11:00",
          departureOffset: "+12:00",
          arrivalOffset: "+12:45",
          aircraft: "HondaJet Elite",
          capacity: 5,
          price: 699,
        })
      );
    });

    [wednesday, saturday].forEach((day, index) => {
      flights.push(
        createFlight({
          flightNo: `DF4${weekCode}${index + 1}B`,
          from: "NZCI",
          to: "NZNE",
          date: day,
          departureTime: "10:00",
          arrivalTime: "11:20",
          departureOffset: "+12:45",
          arrivalOffset: "+12:00",
          aircraft: "HondaJet Elite",
          capacity: 5,
          price: 699,
        })
      );
    });

    // Lake Tekapo service.
    flights.push(
      createFlight({
        flightNo: `DF5${weekCode}A`,
        from: "NZNE",
        to: "NZTL",
        date: monday,
        departureTime: "11:00",
        arrivalTime: "12:45",
        aircraft: "HondaJet Elite",
        capacity: 5,
        price: 399,
      })
    );

    flights.push(
      createFlight({
        flightNo: `DF5${weekCode}B`,
        from: "NZTL",
        to: "NZNE",
        date: tuesday,
        departureTime: "13:00",
        arrivalTime: "14:35",
        aircraft: "HondaJet Elite",
        capacity: 5,
        price: 399,
      })
    );
  }

  return flights;
}


export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");

  if (secret !== process.env.SEED_SECRET) {
    return Response.json(
      {
        ok: false,
        message: "Unauthorized.",
      },
      { status: 401 }
    );
  }

  try {
    const db = await getDb();
    const flights = generateFlights();

    await db.collection("flights").deleteMany({});
    await db.collection("flights").insertMany(flights);

    return Response.json({
      ok: true,
      message: "Flights seeded successfully.",
      count: flights.length,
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