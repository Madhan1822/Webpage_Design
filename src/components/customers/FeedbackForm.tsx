import { useState, type FormEvent } from "react";
import { CheckCircle2, LockKeyhole, MessageSquare, Star, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

const labels = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];
type FeedbackError = "name" | "rating" | "comment" | "contact" | "email";

export function FeedbackForm() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [file, setFile] = useState<{ url: string; type: string; name: string } | null>(null);
  const [displayConsent, setDisplayConsent] = useState(false);
  const [contactConsent, setContactConsent] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<FeedbackError, string>>>({});
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Partial<Record<FeedbackError, string>> = {};
    if (!name.trim()) errs.name = "Please enter your name.";
    if (!rating) errs.rating = "Please select a rating.";
    if (comment.trim().length < 10) errs.comment = "Please write at least 10 characters.";
    if (!email.trim() && !phone.trim()) {
      errs.contact = "Please provide an email address or phone number.";
    } else if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    setErrors(errs);
    if (!Object.keys(errs).length) setDone(true);
  };

  const reset = () => {
    setRating(0);
    setComment("");
    setName("");
    setEmail("");
    setPhone("");
    setFile(null);
    setDisplayConsent(false);
    setContactConsent(false);
    setErrors({});
    setDone(false);
  };

  return (
    <section id="feedback" className="bg-gray-100 py-12 md:py-16">
      <div className="intelitor-container">
        <div className="mb-8 text-center md:mb-10">
          <p className="intelitor-eyebrow mb-3">Customer Feedback</p>
          <h2 className="font-display text-3xl font-semibold leading-tight md:text-[2.5rem]">
            Share Your Experience with Intelitor
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Your feedback helps us understand your experience and serve you better.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <div className="rounded-3xl border bg-card p-6 shadow-card md:p-10">
            {done ? (
              <div className="py-10 text-center" role="status" aria-live="polite">
                <CheckCircle2 className="mx-auto size-16 text-success" aria-hidden="true" />
                <p className="mt-5 font-display text-2xl font-semibold">
                  Thank you for sharing your feedback. Your submission has been received and is
                  pending review.
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  This prototype does not send or store submissions.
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
                  <Label htmlFor="name" className="mb-2 block">
                    Customer name <span aria-hidden="true">*</span>
                  </Label>
                  <Input
                    id="name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    maxLength={100}
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-sm text-destructive">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <Label id="rating-label" className="mb-3 block">
                    Your rating <span aria-hidden="true">*</span>
                  </Label>
                  <div
                    role="group"
                    aria-labelledby="rating-label"
                    aria-describedby={errors.rating ? "rating-error" : undefined}
                    className="flex flex-wrap items-center gap-1"
                    onMouseLeave={() => setHover(0)}
                  >
                    {[1, 2, 3, 4, 5].map((i) => (
                      <button
                        type="button"
                        key={i}
                        aria-label={`${i} star${i > 1 ? "s" : ""} - ${labels[i]}`}
                        aria-pressed={rating === i}
                        onClick={() => setRating(i)}
                        onMouseEnter={() => setHover(i)}
                        className="rounded p-1 transition hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Star
                          aria-hidden="true"
                          className={cn(
                            "size-9",
                            i <= (hover || rating) ? "fill-star text-star" : "text-border",
                          )}
                        />
                      </button>
                    ))}
                    <span className="ml-3 text-sm font-medium text-muted-foreground" aria-live="polite">
                      {labels[hover || rating]}
                    </span>
                  </div>
                  {errors.rating && (
                    <p id="rating-error" className="mt-1 text-sm text-destructive">
                      {errors.rating}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="comment" className="mb-2 block">
                    Feedback / experience <span aria-hidden="true">*</span>
                  </Label>
                  <Textarea
                    id="comment"
                    rows={5}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Tell us about your experience..."
                    maxLength={1000}
                    required
                    aria-invalid={Boolean(errors.comment)}
                    aria-describedby={errors.comment ? "comment-error" : undefined}
                  />
                  {errors.comment && (
                    <p id="comment-error" className="mt-1 text-sm text-destructive">
                      {errors.comment}
                    </p>
                  )}
                </div>

                <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:p-6">
                  <div className="mb-4 flex items-start gap-3">
                    <LockKeyhole className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                    <div>
                      <h3 className="font-display font-semibold">Private contact details</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        Your email and phone number are private and will not be displayed publicly.
                        Please provide at least one.
                      </p>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="email" className="mb-2 block">
                        Email address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email || errors.contact)}
                        aria-describedby={
                          errors.email ? "email-error" : errors.contact ? "contact-error" : undefined
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="mb-2 block">
                        Phone number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Your phone number"
                        aria-invalid={Boolean(errors.contact)}
                        aria-describedby={errors.contact ? "contact-error" : undefined}
                      />
                    </div>
                  </div>
                  {errors.email && (
                    <p id="email-error" className="mt-2 text-sm text-destructive">
                      {errors.email}
                    </p>
                  )}
                  {errors.contact && (
                    <p id="contact-error" className="mt-2 text-sm text-destructive">
                      {errors.contact}
                    </p>
                  )}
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
                      <Upload className="size-7 text-primary" aria-hidden="true" />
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

                <div className="space-y-4">
                  <div className="rounded-xl border p-4">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="display-consent"
                        checked={displayConsent}
                        onCheckedChange={(v) => setDisplayConsent(v === true)}
                        className="mt-0.5"
                      />
                      <Label
                        htmlFor="display-consent"
                        className="text-sm font-normal leading-relaxed text-muted-foreground"
                      >
                        I give Intelitor permission to display my feedback on its website. My
                        feedback may be published after review and approval.
                      </Label>
                    </div>
                  </div>
                  <div className="rounded-xl border p-4">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="contact-consent"
                        checked={contactConsent}
                        onCheckedChange={(v) => setContactConsent(v === true)}
                        className="mt-0.5"
                      />
                      <Label
                        htmlFor="contact-consent"
                        className="text-sm font-normal leading-relaxed text-muted-foreground"
                      >
                        I agree that Intelitor may contact me using the phone number or email
                        provided regarding my feedback.
                      </Label>
                    </div>
                  </div>
                  <p className="px-1 text-sm leading-relaxed text-muted-foreground">
                    You can withdraw your consent at any time by contacting Intelitor at [email].
                  </p>
                </div>

                <div className="space-y-3 pt-1">
                  <p className="text-center text-sm text-muted-foreground">
                    All feedback is reviewed by the Intelitor team before it is published.
                  </p>
                  <Button type="submit" size="lg" className="h-12 w-full font-semibold shadow-glow">
                    Submit Feedback
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
