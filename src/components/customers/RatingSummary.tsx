import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { googleReviews, googleSummary } from "@/data/customers";
import { Stars } from "./Stars";

const ratingLevels = [5, 4, 3, 2, 1] as const;

function GoogleLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Google">
      <path
        fill="#FFC107"
        d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
      />
      <path
        fill="#FF3D00"
        d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
      />
    </svg>
  );
}

export function RatingSummary() {
  const { totalReviews, ratingDistribution, reviewsUrl } = googleSummary;
  const distributionAvailable =
    ratingDistribution !== null && totalReviews !== null && totalReviews > 0;
  const reviewRows = Array.from({ length: 4 }, (_, index) => googleReviews[index] ?? null);

  return (
    <section id="reviews" className="bg-primary/10 pb-12 pt-6 md:pb-16 md:pt-8">
      <div className="intelitor-container">
        <div className="mx-auto mb-6 max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold leading-tight text-foreground md:text-[2.5rem]">
            Google Reviews
          </h2>
          <p className="mx-auto mt-3 max-w-none text-base leading-relaxed text-muted-foreground lg:whitespace-nowrap">
            Real experiences. Genuine feedback. Lasting trust from the families and businesses we
            protect.
          </p>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          <div className="flex h-full flex-col rounded-3xl border border-primary bg-card p-6 shadow-card md:p-8 lg:p-10">
            <div className="flex items-center gap-5 border-b pb-8">
              <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl border bg-background">
                <GoogleLogo className="size-8" />
              </span>
              <span className="font-display text-3xl font-semibold leading-tight text-foreground">
                Overall rating
              </span>
            </div>

            <div className="flex-1 pt-8">
              <h3 className="font-display text-lg font-semibold">Rating distribution</h3>
              <div className="mt-6 space-y-5">
                {ratingLevels.map((stars) => {
                  const count = ratingDistribution?.[stars] ?? null;
                  const percentage =
                    distributionAvailable && count !== null && totalReviews
                      ? Math.min((count / totalReviews) * 100, 100)
                      : 0;

                  return (
                    <div
                      key={stars}
                      className="grid grid-cols-[4rem_minmax(0,1fr)_5.5rem] items-center gap-4"
                    >
                      <span className="text-base text-foreground">{stars} stars</span>
                      <div
                        className="h-3 overflow-hidden rounded-full bg-muted"
                        aria-hidden="true"
                      >
                        <div
                          className="h-full rounded-full bg-star transition-none"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="text-right text-base text-muted-foreground">
                        {count === null ? "—" : `${count}`}
                      </span>
                    </div>
                  );
                })}
              </div>
              {distributionAvailable && (
                <p className="mt-2 text-right text-xs text-muted-foreground">Review count</p>
              )}
            </div>

            <Button asChild className="mt-8 h-12 w-full font-semibold">
              <a href={reviewsUrl} target="_blank" rel="noopener noreferrer">
                See more reviews on Google
                <ExternalLink aria-hidden="true" />
              </a>
            </Button>
          </div>

          <div className="flex h-full flex-col rounded-3xl border border-primary bg-card p-6 shadow-card md:p-8 lg:p-10">
            <div className="grid flex-1 gap-4 sm:grid-cols-2">
              {reviewRows.map((review, index) => (
                <article
                  key={review ? `${review.name}-${index}` : `review-placeholder-${index}`}
                  className="flex min-h-48 flex-col rounded-2xl border bg-background p-4 transition duration-300 hover:-translate-y-1 hover:border-navy hover:shadow-xl md:p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h4 className="break-words font-semibold text-foreground">
                        {review?.name ?? "Customer name unavailable"}
                      </h4>
                      {review?.date ? (
                        <p className="mt-1 text-xs text-muted-foreground">{review.date}</p>
                      ) : (
                        <p className="mt-1 text-xs text-muted-foreground">Review date unavailable</p>
                      )}
                    </div>
                    <GoogleLogo className="size-6 shrink-0" />
                  </div>
                  {review ? (
                    <Stars value={review.rating} className="mt-3" />
                  ) : (
                    <p className="mt-3 text-xs text-muted-foreground">Star rating unavailable</p>
                  )}
                  <p className="mt-3 flex-1 break-words text-sm leading-relaxed text-muted-foreground">
                    {review?.text ?? "Genuine Google review text will appear here when available."}
                  </p>
                  {review?.url && (
                    <a
                      href={review.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      View on Google
                      <ExternalLink aria-hidden="true" className="size-4" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
