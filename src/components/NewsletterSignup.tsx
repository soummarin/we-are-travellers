import { useId, useState } from "react";
import { ArrowRight, Info, Mail } from "lucide-react";
import { toast } from "sonner";
import EditorialImage from "@/components/EditorialImage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface NewsletterSignupProps {
  variant?: "inline" | "hero" | "split";
  backgroundImage?: string;
}

const NewsletterSignup = ({ variant = "inline", backgroundImage }: NewsletterSignupProps) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [previewedEmail, setPreviewedEmail] = useState<string | null>(null);
  const idPrefix = useId();
  const nameId = `${idPrefix}-name`;
  const emailId = `${idPrefix}-email`;
  const noteId = `${idPrefix}-note`;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    const trimmed = email.trim();
    if (!trimmed) return;
    setPreviewedEmail(trimmed);
    toast.info("Demo preview only — your email was not saved or subscribed.");
    setEmail("");
    setName("");
  };

  if (variant === "split" && backgroundImage) {
    return (
      <section className="rounded-2xl overflow-hidden border border-border bg-card">
        <div className="grid md:grid-cols-2">
          <div className="relative h-64 md:h-auto min-h-[280px] bg-ocean-scrim">
            <EditorialImage
              src={backgroundImage}
              alt="Travel dispatch preview"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 photo-scrim-hero" />
            <div className="relative h-full flex flex-col items-start justify-end p-8 md:p-10">
              <p className="text-[11px] uppercase tracking-[0.24em] text-ocean-on-scrim-accent font-semibold mb-2">
                Field Notes
              </p>
              <h3 className="font-display text-3xl md:text-4xl font-semibold text-ocean-on-scrim leading-tight">
                Stay up to date with new dispatches
              </h3>
            </div>
          </div>

          <div className="p-8 md:p-10 flex flex-col justify-center">
            <form onSubmit={handleSubmit} className="space-y-4">
              <p id={noteId} className="text-xs text-muted-foreground flex items-start gap-2">
                <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span>Portfolio demonstration only — submissions are not stored and no emails are sent.</span>
              </p>
              <div>
                <Label htmlFor={nameId} className="mb-1.5">
                  Name <span className="text-muted-foreground font-normal">(optional)</span>
                </Label>
                <Input
                  id={nameId}
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              </div>
              <div>
                <Label htmlFor={emailId} className="mb-1.5">
                  Email address
                </Label>
                <Input
                  id={emailId}
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  aria-describedby={noteId}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>
              <Button type="submit">
                <span>Preview subscription</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              {previewedEmail && (
                <p role="status" className="text-xs text-muted-foreground bg-muted rounded-lg px-3.5 py-2.5 border border-border">
                  Simulated preview for <strong>{previewedEmail}</strong>. Nothing was saved or transmitted.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    );
  }

  if (variant === "hero" && backgroundImage) {
    return (
      <section className="relative min-h-[22rem] overflow-hidden rounded-2xl border border-border bg-ocean-scrim">
        <EditorialImage
          src={backgroundImage}
          alt=""
          sizes="100vw"
        />
        <div className="absolute inset-0 photo-scrim-hero" />
        <div className="relative h-full flex items-center justify-center px-6 py-14">
          <div className="text-center max-w-lg w-full">
            <p className="text-ocean-on-scrim-accent text-[11px] font-semibold uppercase tracking-[0.28em] mb-3">
              Seasonal Dispatch
            </p>
            <h3 className="font-display text-3xl md:text-4xl font-semibold text-ocean-on-scrim mb-3">
              Never miss a <span className="italic text-ocean-on-scrim-accent">new story</span>
            </h3>
            <p id={noteId} className="text-xs text-ocean-on-scrim-muted mb-5">
              Portfolio preview only — email addresses are not stored or subscribed.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
              <label htmlFor={emailId} className="visually-hidden">
                Email address
              </label>
              <input
                id={emailId}
                name="email"
                type="email"
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                aria-describedby={noteId}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="min-w-0 flex-1 min-h-11 bg-ocean-scrim/80 border border-white/25 rounded-lg px-4 py-2.5 text-ocean-on-scrim text-sm placeholder:text-ocean-on-scrim-muted/75"
                required
              />
              <Button type="submit" className="bg-ocean-on-scrim-accent text-ocean-scrim hover:bg-ocean-on-scrim-accent/90">
                Preview signup
              </Button>
            </form>
            {previewedEmail && (
              <p role="status" className="mt-4 text-xs text-ocean-on-scrim bg-ocean-scrim/80 border border-white/20 rounded-lg px-3.5 py-2.5">
                Preview only for <strong>{previewedEmail}</strong> — no subscription was recorded.
              </p>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-border bg-card p-8 md:p-12 text-center max-w-3xl mx-auto">
      <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-muted text-primary mb-4">
        <Mail className="w-5 h-5" aria-hidden="true" />
      </div>
      <p className="text-[11px] uppercase tracking-[0.26em] text-primary mb-2 font-semibold">
        Where to next?
      </p>
      <h3 className="font-display text-3xl md:text-4xl font-semibold text-card-foreground mb-3">
        Field dispatches, <span className="italic text-primary">told slowly</span>
      </h3>
      <p id={noteId} className="text-xs text-muted-foreground mb-6 max-w-md mx-auto">
        Demo form only — no email address is collected, saved, or subscribed.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto">
        <Label htmlFor={emailId} className="visually-hidden">
          Email address
        </Label>
        <Input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          aria-describedby={noteId}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="flex-1"
          required
        />
        <Button type="submit">
          <span>Try preview</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Button>
      </form>
      {previewedEmail && (
        <p role="status" className="mt-4 text-xs text-muted-foreground bg-muted rounded-lg px-4 py-2.5 max-w-md mx-auto border border-border">
          Demo preview complete for <strong>{previewedEmail}</strong>. No email was saved or sent.
        </p>
      )}
    </section>
  );
};

export default NewsletterSignup;
