export const sampleFlights = [
  {
    id: "1",
    flightNo: "DF101",
    from: "NZNE",
    to: "YSSY",
    fromName: "Dairy Flat",
    toName: "Sydney",
    departureTime: "2026-06-05T10:00:00+12:00",
    arrivalTime: "2026-06-05T11:45:00+10:00",
    aircraft: "SyberJet SJ30i",
    capacity: 6,
    price: 899,
  },
  {
    id: "2",
    flightNo: "DF201",
    from: "NZNE",
    to: "NZRO",
    fromName: "Dairy Flat",
    toName: "Rotorua",
    departureTime: "2026-06-01T07:30:00+12:00",
    arrivalTime: "2026-06-01T08:20:00+12:00",
    aircraft: "Cirrus SF50",
    capacity: 4,
    price: 199,
  },
  {
    id: "3",
    flightNo: "DF301",
    from: "NZNE",
    to: "NZGB",
    fromName: "Dairy Flat",
    toName: "Claris",
    departureTime: "2026-06-01T09:00:00+12:00",
    arrivalTime: "2026-06-01T09:35:00+12:00",
    aircraft: "Cirrus SF50",
    capacity: 4,
    price: 149,
  },
];

export function formatDateTime(value) {
  return new Date(value).toLocaleString("en-NZ", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}