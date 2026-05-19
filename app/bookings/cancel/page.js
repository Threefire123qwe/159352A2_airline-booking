import CancelBookingForm from "@/components/CancelBookingForm";
import Breadcrumbs from "@/components/Breadcrumbs";

export default async function CancelBookingPage({ searchParams }) {
  const params = await searchParams;
  const bookingRef = params.bookingRef || "";
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <section className="mx-auto max-w-3xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Cancel Booking" },
          ]}
        />

        <div className="mt-6 rounded-2xl bg-white p-8 shadow-sm">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-red-600">
            Cancel Booking
          </p>

          <h1 className="text-3xl font-bold">Cancel your booking</h1>

          <p className="mt-3 text-slate-600">
            Enter your booking reference to cancel an existing booking.
          </p>

          <CancelBookingForm initialBookingRef={bookingRef} />

          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h2 className="font-semibold">Tip</h2>
            <p className="mt-2 text-sm text-slate-600">
              You can find your booking reference on the invoice page or in My Bookings.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}