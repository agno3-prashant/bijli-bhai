import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { PortalShell } from "@/components/electrician/PortalShell";
import type { BookingView } from "@/domains/booking/types";
import { BOOKING_STATUS_LABEL } from "@/domains/booking/types";
import { useAuth } from "@/lib/auth";
import { listMyBookings, subscribeMarketplace } from "@/services/marketplace";

export default function CustomerHome() {
  const { profile } = useAuth();
  const [rows, setRows] = useState<BookingView[]>([]);

  useEffect(() => {
    const load = () => listMyBookings().then(setRows).catch(() => setRows([]));
    load();
    return subscribeMarketplace(load);
  }, []);

  return (
    <PortalShell title="My bookings" audience="customer">
      <h1 className="font-display text-3xl font-extrabold">
        Namaste{profile?.full_name ? `, ${profile.full_name}` : ""}
      </h1>
      <p className="mt-2 text-sm text-navy-600">Apni bookings. Guest bookings bhi yahan dikhengi agar isi browser se book hui hon.</p>
      <Link
        to="/book"
        className="mt-5 inline-flex min-h-12 items-center rounded-xl bg-yellow px-5 font-semibold text-navy-950"
      >
        Nayi booking
      </Link>
      <div className="mt-6 space-y-3">
        {rows.length === 0 ? (
          <p className="text-sm text-navy-600">Abhi koi booking nahi.</p>
        ) : (
          rows.map((row) => (
            <Link
              key={row.booking.id}
              to={`/booking/${row.booking.reference}`}
              className="block rounded-2xl border border-navy-100 bg-white p-4"
            >
              <p className="font-display text-lg font-bold">{row.booking.reference}</p>
              <p className="text-sm text-navy-600">
                {row.booking.service_slug} · {row.booking.city} · {BOOKING_STATUS_LABEL[row.booking.status]}
              </p>
            </Link>
          ))
        )}
      </div>
    </PortalShell>
  );
}
