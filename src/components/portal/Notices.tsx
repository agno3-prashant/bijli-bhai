import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import type { AppNotice } from "@/domains/booking/types";
import { listNotices, markNoticeRead, subscribeMarketplace } from "@/services/marketplace";

export function Notices() {
  const [rows, setRows] = useState<AppNotice[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const load = () => {
      listNotices().then(setRows).catch(() => setRows([]));
    };
    load();
    const unsubscribe = subscribeMarketplace(load);
    const timer = window.setInterval(load, 15000);
    return () => {
      unsubscribe();
      window.clearInterval(timer);
    };
  }, []);

  const unread = rows.filter((item) => !item.read_at).length;

  async function openNotice(notice: AppNotice) {
    if (!notice.read_at) {
      await markNoticeRead(notice.id).catch(() => undefined);
      setRows((current) =>
        current.map((item) => (item.id === notice.id ? { ...item, read_at: new Date().toISOString() } : item)),
      );
    }
    setOpen(false);
  }

  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-label={unread ? `${unread} unread notices` : "Notices"}
        onClick={() => setOpen((value) => !value)}
        className="relative rounded-lg px-2 py-1 text-white/80 hover:bg-white/10"
      >
        Notices
        {unread ? (
          <span className="ml-1 inline-flex min-w-5 items-center justify-center rounded-full bg-yellow px-1.5 text-[11px] font-bold text-navy-950">
            {unread}
          </span>
        ) : null}
      </button>
      {open ? (
        <div className="absolute right-0 z-20 mt-2 w-72 rounded-2xl border border-navy-100 bg-white p-3 text-ink shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-navy-500">In-app notices</p>
          <p className="mt-1 text-xs text-navy-500">SMS nahi. Call aur WhatsApp fallback rehte hain.</p>
          {rows.length === 0 ? <p className="mt-3 text-sm text-navy-600">Koi notice nahi.</p> : null}
          <ul className="mt-2 max-h-80 space-y-2 overflow-auto">
            {rows.map((notice) => {
              const className = `block rounded-xl px-3 py-2 text-left text-sm ${notice.read_at ? "bg-mist text-navy-600" : "bg-yellow/20 text-navy-950"}`;
              const inner = (
                <>
                  <span className="block font-semibold">{notice.title}</span>
                  <span className="block">{notice.body}</span>
                </>
              );
              return (
                <li key={notice.id}>
                  {notice.href ? (
                    <Link to={notice.href} className={className} onClick={() => openNotice(notice)}>
                      {inner}
                    </Link>
                  ) : (
                    <button type="button" className={`${className} w-full`} onClick={() => openNotice(notice)}>
                      {inner}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
