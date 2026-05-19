import SearchBookingsForm from "@/components/SearchBookingsForm";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function SearchBookingsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <section className="mx-auto max-w-3xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "My Bookings" },
          ]}
        />

        <div className="mt-6 rounded-2xl bg-white p-8 shadow-sm">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-600">
            Find Bookings
          </p>

          <h1 className="text-3xl font-bold">Find your booked flights</h1>

          <p className="mt-3 text-slate-600">
            Enter your email address to view all scheduled flights you are booked on.
          </p>

          <SearchBookingsForm />
        </div>
      </section>
    </main>
  );
}