import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";

import { Section } from "@/components/layout/Section";
import { trackCta } from "@/lib/contact";
import {
  formatReviewDate,
  listApprovedReviews,
  publicCustomerName,
  subscribeReviews,
  type PublicReview,
} from "@/lib/reviews";

export function ReviewsTeaser() {
  const [reviews, setReviews] = useState<PublicReview[] | null>(null);

  useEffect(() => {
    const load = () => {
      listApprovedReviews()
        .then((items) => setReviews(items.slice(0, 6)))
        .catch(() => setReviews([]));
    };
    load();
    return subscribeReviews(load);
  }, []);

  return (
    <Section id="reviews" className="bg-canvas">
      {reviews && reviews.length > 0 ? (
        <>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-navy-600">
                Reviews
              </p>
              <h2 className="section-title mt-2">Customers ka Experience</h2>
            </div>
            <Link
              to="/reviews"
              className="text-sm font-semibold text-navy-800 hover:underline"
            >
              Sabhi Reviews Dekhein
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="surface-card flex h-full flex-col p-5"
              >
                <div
                  className="flex items-center gap-1"
                  aria-label={`${review.rating} out of 5`}
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < review.rating ? "fill-yellow text-yellow" : "text-navy-200"}`}
                      aria-hidden
                    />
                  ))}
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-700">
                  {review.review_text}
                </p>
                <p className="mt-4 text-sm font-semibold text-ink">
                  {publicCustomerName(review.customer_name)}
                </p>
                <p className="text-xs text-slate">
                  {review.locality} · {review.service} ·{" "}
                  {formatReviewDate(review.created_at)}
                </p>
              </article>
            ))}
          </div>
        </>
      ) : (
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-navy-600">
            Reviews
          </p>
          <h2 className="section-title mt-2">Customers ka Experience</h2>
          <div className="surface-card mt-8 px-6 py-10 sm:px-10 sm:py-12">
            {reviews === null ? (
              <p className="text-slate">Loading reviews…</p>
            ) : (
              <>
                <p className="font-display text-[1.45rem] font-bold tracking-tight text-ink sm:text-3xl">
                  Service li hai? Experience share karein.
                </p>
                <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-slate">
                  Approved reviews yahan dikhenge. Fake ratings nahi dikhate.
                </p>
                <Link
                  to="/review"
                  onClick={() =>
                    trackCta({
                      event: "review_started",
                      label: "Homepage review invite",
                    })
                  }
                  className="mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-yellow px-7 font-semibold text-navy-950 shadow-[0_8px_24px_rgba(255,212,0,0.28)]"
                >
                  Review Dein
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </Section>
  );
}
