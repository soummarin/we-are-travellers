import { FormEvent, useRef, useState } from "react";
import { AlertCircle, Info, Mail, MapPin, MessageCircle, Compass } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import EditorialImage from "@/components/EditorialImage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toAbsoluteUrl } from "@/lib/site";

interface ContactDraft {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const faqs = [
  {
    q: "Is We Are Travellers a real publication or travel agency?",
    a: "We Are Travellers is a fictional independent travel journal built as a frontend engineering portfolio project. All routes, budgets, and field guides are illustrative.",
  },
  {
    q: "Are contact form submissions stored or emailed?",
    a: "No. This application has no backend server — submitting the form generates an honest local preview on this page without transmitting or saving your details.",
  },
  {
    q: "Do cart items or newsletter demos persist?",
    a: "Cart items remain strictly in React memory for the active page session and reset on refresh. Newsletter inputs demonstrate client validation only.",
  },
  {
    q: "How are seasonal recommendations calculated?",
    a: "Each country lists curated peak travel months. Selecting any month on the homepage filters countries whose recommended seasons match that month.",
  },
];

const Contact = () => {
  const [draft, setDraft] = useState<ContactDraft>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [touched, setTouched] = useState<Record<keyof ContactDraft, boolean>>({
    name: false,
    email: false,
    subject: false,
    message: false,
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [previewSubmission, setPreviewSubmission] = useState<ContactDraft | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const validateField = (field: keyof ContactDraft, value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === "name" && trimmed.length < 2) {
      return "Please enter your name (at least 2 characters).";
    }
    if (field === "email") {
      if (!trimmed) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return "Enter an email address in the format you@example.com.";
      }
    }
    if (field === "subject" && trimmed.length < 3) {
      return "Please add a short subject (at least 3 characters).";
    }
    if (field === "message" && trimmed.length < 10) {
      return "Please write a message of at least 10 characters.";
    }
    return undefined;
  };

  const handleFieldChange = (field: keyof ContactDraft, value: string) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    }
  };

  const handleFieldBlur = (field: keyof ContactDraft) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, draft[field]) }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {
      name: validateField("name", draft.name),
      email: validateField("email", draft.email),
      subject: validateField("subject", draft.subject),
      message: validateField("message", draft.message),
    };
    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.subject) {
      subjectRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    setPreviewSubmission({
      name: draft.name.trim(),
      email: draft.email.trim(),
      subject: draft.subject.trim(),
      message: draft.message.trim(),
    });
  };

  return (
    <Layout>
      <SEO
        title="Contact"
        description="Explore the We Are Travellers contact demo form, editorial concept notes, and frequently asked questions."
        path="/contact"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact We Are Travellers",
            url: toAbsoluteUrl("/contact"),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: toAbsoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Contact", item: toAbsoluteUrl("/contact") },
            ],
          },
        ]}
      />

      {/* Header */}
      <section className="border-b border-border bg-ocean-mid/35">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 md:py-18">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Contact" }]} className="mb-6" />

          <p className="text-[11px] uppercase tracking-[0.28em] text-primary font-semibold mb-3">
            Contact &amp; Inquiries
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-foreground leading-[1.02]">
            Send us a <span className="italic text-primary">postcard.</span>
          </h1>
          <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            This page demonstrates accessible client-side form validation and honest non-backend interaction.
          </p>
        </div>
      </section>

      {/* Form & Info */}
      <section className="max-w-6xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid lg:grid-cols-[1.35fr_1fr] gap-8 items-start">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="rounded-2xl bg-card border border-border p-6 sm:p-8 md:p-10 space-y-5"
          >
            <div className="rounded-xl bg-muted/60 border border-border px-4 py-3 text-xs text-muted-foreground flex items-start gap-2.5">
              <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>Portfolio demo notice:</strong> This form does not connect to any backend or email service. Submitting generates a local preview only — your message is not sent or saved.
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="contact-name" className="mb-1.5">
                  Full name <span className="text-primary" aria-hidden="true">*</span>
                </Label>
                <Input
                  ref={nameRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  enterKeyHint="next"
                  required
                  value={draft.name}
                  onChange={(e) => handleFieldChange("name", e.target.value)}
                  onBlur={() => handleFieldBlur("name")}
                  aria-invalid={errors.name ? "true" : "false"}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className={errors.name ? "border-destructive" : undefined}
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 text-xs text-destructive flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="contact-email" className="mb-1.5">
                  Email address <span className="text-primary" aria-hidden="true">*</span>
                </Label>
                <Input
                  ref={emailRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  required
                  value={draft.email}
                  onChange={(e) => handleFieldChange("email", e.target.value)}
                  onBlur={() => handleFieldBlur("email")}
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className={errors.email ? "border-destructive" : undefined}
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 text-xs text-destructive flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="contact-subject" className="mb-1.5">
                Subject <span className="text-primary" aria-hidden="true">*</span>
              </Label>
              <Input
                ref={subjectRef}
                id="contact-subject"
                name="subject"
                type="text"
                enterKeyHint="next"
                required
                value={draft.subject}
                onChange={(e) => handleFieldChange("subject", e.target.value)}
                onBlur={() => handleFieldBlur("subject")}
                aria-invalid={errors.subject ? "true" : "false"}
                aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                className={errors.subject ? "border-destructive" : undefined}
              />
              {errors.subject && (
                <p id="contact-subject-error" className="mt-1.5 text-xs text-destructive flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.subject}</span>
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="contact-message" className="mb-1.5">
                Message <span className="text-primary" aria-hidden="true">*</span>
              </Label>
              <Textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                rows={5}
                required
                value={draft.message}
                onChange={(e) => handleFieldChange("message", e.target.value)}
                onBlur={() => handleFieldBlur("message")}
                aria-invalid={errors.message ? "true" : "false"}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                className={errors.message ? "border-destructive" : undefined}
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1.5 text-xs text-destructive flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Button type="submit">Preview draft (not sent)</Button>
              {previewSubmission && (
                <button
                  type="button"
                  onClick={() => {
                    setPreviewSubmission(null);
                    setDraft({ name: "", email: "", subject: "", message: "" });
                    setTouched({ name: false, email: false, subject: false, message: false });
                    setErrors({});
                  }}
                  className="text-xs font-semibold text-muted-foreground hover:text-primary underline underline-offset-4"
                >
                  Clear preview
                </button>
              )}
            </div>

            {previewSubmission && (
              <div
                role="status"
                className="rounded-xl border border-primary/40 bg-muted/70 p-4 space-y-2 text-sm"
              >
                <p className="font-semibold text-foreground flex items-center gap-2">
                  <Info className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Draft preview only — nothing was sent or stored</span>
                </p>
                <p className="text-xs text-muted-foreground">
                  No backend is connected to this portfolio demo. Here is a summary of what your form validated locally:
                </p>
                <dl className="text-xs space-y-1 pt-1 text-foreground/90">
                  <div>
                    <dt className="inline font-semibold">From: </dt>
                    <dd className="inline">{previewSubmission.name} ({previewSubmission.email})</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold">Subject: </dt>
                    <dd className="inline">{previewSubmission.subject}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold">Message: </dt>
                    <dd className="inline">{previewSubmission.message}</dd>
                  </div>
                </dl>
              </div>
            )}
          </form>

          {/* Editorial Info & Map Frame */}
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden border border-border bg-ocean-scrim aspect-[16/9] relative">
              <EditorialImage
                src="/images/world-map.jpg"
                alt="Topographic paper maps arranged on a desk"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 photo-scrim-bottom" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-[10px] uppercase tracking-[0.22em] text-ocean-on-scrim-accent font-semibold">
                  Fictional Desk
                </p>
                <p className="font-display text-lg font-semibold text-ocean-on-scrim">
                  Lisbon · On the road
                </p>
              </div>
            </div>

            <p className="text-xs text-muted-foreground px-1">
              Illustrative editorial contact details for this portfolio concept:
            </p>

            {[
              { icon: Mail, label: "Editorial Desk", value: "hello@wearetravellers.com" },
              { icon: Compass, label: "Journal", value: "Independent Slow-Travel Concept" },
              { icon: MessageCircle, label: "Demo Note", value: "Messages are previewed locally only" },
              { icon: MapPin, label: "Home Base", value: "Lisbon, Portugal" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-card border border-border p-4 flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0 text-primary">
                  <item.icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-semibold">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium text-foreground">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-4xl mx-auto mt-16 md:mt-20">
          <p className="text-[11px] uppercase tracking-[0.28em] text-primary text-center mb-2 font-semibold">
            FAQ
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground text-center mb-8">
            Frequently asked questions
          </h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl bg-card border border-border p-5 hover:border-primary/60 transition-colors"
              >
                <summary className="cursor-pointer font-semibold text-foreground flex items-center justify-between gap-4 list-none">
                  <span>{f.q}</span>
                  <span
                    aria-hidden="true"
                    className="text-primary text-xl leading-none group-open:rotate-45 transition-transform"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
