import { useState, type FormEvent } from "react";
import { CheckCircle2, MessageSquare, ShieldCheck, Star, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

const labels = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

const highlights = [
  "Rate your overall experience with Intelitor",
  "Tell us what worked and what we can improve",
  "Help other families and businesses choose with confidence",
];

export function FeedbackForm() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");
  const [file, setFile] = useState<{ url: string; type: string; name: string } | null>(null);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<"rating" | "comment" | "consent", string>>>(
    {},
  );
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Partial<Record<"rating" | "comment" | "consent", string>> = {};
    if (!rating) errs.rating = "Please select a rating.";
    if (comment.trim().length < 10) errs.comment = "Please write at least 10 characters.";
    if (!consent) errs.consent = "Please give consent to continue.";
    setErrors(errs);
    if (!Object.keys(errs).length) setDone(true);
  };

  const reset = () => {
    setRating(0);
    setComment("");
    setName("");
    setFile(null);
    setConsent(false);
    setDone(false);
  };

  return (
    <section id="feedback" className="bg-primary/5 py-16 md:py-24">
      <div className="intelitor-container">
        <div className="mb-8 text-center md:mb-10">
          <p className="intelitor-eyebrow mb-3">Customer Feedback</p>
          <h2 className="font-display text-3xl font-semibold leading-tight md:text-[2.5rem]">
            Share Your Experience with Intelitor
          </h2>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-8">
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
              Your feedback helps us understand your experience and serve you better. Whether it is
              a quick note or a detailed story, we would love to hear from you.
            </p>

            <ul className="mt-8 space-y-4">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <CheckCircle2 className="size-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-foreground">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-start gap-4 rounded-2xl border bg-card p-5 shadow-card">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ShieldCheck className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-base font-semibold text-foreground">
                  Your Privacy Matters
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  We only publish feedback, names and media that you explicitly approve.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border bg-card p-6 shadow-card md:p-10">
            {done ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto size-16 text-success" />
                <p className="mt-5 font-display text-2xl font-semibold">
                  Thank you for sharing your experience with Intelitor.
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Design preview — feedback is not stored yet.
                </p>
                <Button variant="outline" className="mt-6" onClick={reset}>
                  Submit another response
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-6">
                <div className="flex items-center gap-2 border-b pb-4">
                  <MessageSquare className="size-5 text-primary" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold">
                    Tell Us About Your Experience
                  </p>
                </div>
                <div>
                  <Label className="mb-3 block">Your rating *</Label>
                  <div className="flex items-center gap-1" onMouseLeave={() => setHover(0)}>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <button
                        type="button"
                        key={i}
                        aria-label={`${i} star${i > 1 ? "s" : ""}`}
                        onClick={() => setRating(i)}
                        onMouseEnter={() => setHover(i)}
                        className="rounded p-1 transition hover:scale-110"
                      >
                        <Star
                          className={cn(
                            "size-9",
                            i <= (hover || rating) ? "fill-star text-star" : "text-border",
                          )}
                        />
                      </button>
                    ))}
                    <span className="ml-3 text-sm font-medium text-muted-foreground">
                      {labels[hover || rating]}
                    </span>
                  </div>
                  {errors.rating && (
                    <p className="mt-1 text-sm text-destructive">{errors.rating}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="comment" className="mb-2 block">
                    Your comments *
                  </Label>
                  <Textarea
                    id="comment"
                    rows={5}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Tell us about your experience..."
                    maxLength={1000}
                  />
                  {errors.comment && (
                    <p className="mt-1 text-sm text-destructive">{errors.comment}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="name" className="mb-2 block">
                    Name (optional)
                  </Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    maxLength={100}
                  />
                </div>
                <div>
                  <Label className="mb-2 block">Photo or video (optional)</Label>
                  {file ? (
                    <div className="relative overflow-hidden rounded-xl border">
                      {file.type.startsWith("video") ? (
                        <video src={file.url} controls className="max-h-64 w-full bg-navy" />
                      ) : (
                        <img
                          src={file.url}
                          alt="Selected upload preview"
                          className="max-h-64 w-full object-cover"
                        />
                      )}
                      <button
                        type="button"
                        aria-label="Remove file"
                        onClick={() => setFile(null)}
                        className="absolute right-2 top-2 rounded-full bg-navy/80 p-1.5 text-navy-foreground"
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                  ) : (
                    <label
                      htmlFor="media"
                      className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed p-8 text-center transition hover:border-primary hover:bg-primary/5"
                    >
                      <Upload className="size-7 text-primary" />
                      <span className="text-sm font-medium">Click to upload a photo or video</span>
                      <span className="text-xs text-muted-foreground">JPG, PNG, MP4</span>
                    </label>
                  )}
                  <input
                    id="media"
                    type="file"
                    accept="image/*,video/*"
                    className="sr-only"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) setFile({ url: URL.createObjectURL(f), type: f.type, name: f.name });
                    }}
                  />
                </div>
                <div>
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="consent"
                      checked={consent}
                      onCheckedChange={(v) => setConsent(v === true)}
                      className="mt-0.5"
                    />
                    <Label
                      htmlFor="consent"
                      className="text-sm font-normal leading-relaxed text-muted-foreground"
                    >
                      I give Intelitor permission to publish my feedback, name and uploaded media on
                      its website and other communication channels.
                    </Label>
                  </div>
                  {errors.consent && (
                    <p className="mt-1 text-sm text-destructive">{errors.consent}</p>
                  )}
                </div>
                <Button type="submit" size="lg" className="h-12 w-full font-semibold shadow-glow">
                  Submit Feedback
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
