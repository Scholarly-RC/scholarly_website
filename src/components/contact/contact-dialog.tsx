"use client";

import { CheckCircle2 } from "lucide-react";
import { type FormEvent, type ReactNode, useState } from "react";
import { Button, type ButtonProps } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { type ContactInput, contactSchema } from "@/lib/contact-schema";

type VisibleField = "fullName" | "email" | "subject" | "message";
type FieldErrors = Partial<Record<VisibleField, string>>;
type FormStatus = { kind: "idle" | "error"; message?: string };

type ContactFormValues = ContactInput;

const INITIAL_VALUES: ContactFormValues = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const FIELD_LABELS: Record<VisibleField, string> = {
  fullName: "Name",
  email: "Email",
  subject: "Subject",
  message: "Message",
};

function isVisibleField(value: unknown): value is VisibleField {
  return typeof value === "string" && value in FIELD_LABELS;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} className="text-sm text-red-800" role="alert">
      {message}
    </p>
  ) : null;
}

function ContactField({
  field,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
  placeholder,
}: {
  field: Exclude<VisibleField, "message">;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: "text" | "email";
  autoComplete?: string;
  placeholder: string;
}) {
  const id = `contact-${field}`;
  const errorId = `${id}-error`;

  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-xs uppercase tracking-[0.12em] text-ink-soft">
        {FIELD_LABELS[field]}
        <span className="ml-1 text-brass" aria-hidden="true">
          *
        </span>
      </label>
      <input
        id={id}
        name={field}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className="min-h-11 w-full rounded-[2px] border border-line-strong bg-paper px-3.5 py-2.5 text-[14.5px] text-ink placeholder:text-ink-soft/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass aria-[invalid=true]:border-red-800"
      />
      <FieldError id={errorId} message={error} />
    </div>
  );
}

export function ContactTrigger({
  children,
  className,
  variant = "default",
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
}) {
  return (
    <DialogTrigger asChild>
      <Button type="button" variant={variant} size={size} className={className}>
        {children}
      </Button>
    </DialogTrigger>
  );
}

export function ContactDialogProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>({ kind: "idle" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function resetForm() {
    setValues(INITIAL_VALUES);
    setErrors({});
    setStatus({ kind: "idle" });
    setSubmitted(false);
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen && isSubmitting) {
      return;
    }

    setOpen(nextOpen);
    if (!nextOpen) {
      resetForm();
    }
  }

  function updateField(field: VisibleField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => (current[field] ? { ...current, [field]: undefined } : current));
    if (status.kind === "error") {
      setStatus({ kind: "idle" });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (isVisibleField(field) && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }

      setErrors(nextErrors);
      setStatus({ kind: "error", message: "Please check the highlighted fields." });

      const firstField = Object.keys(nextErrors)[0];
      if (firstField) {
        window.requestAnimationFrame(() => {
          document.getElementById(`contact-${firstField}`)?.focus();
        });
      }
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    setStatus({ kind: "idle" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json().catch(() => null)) as {
        message?: string;
        error?: string;
      } | null;

      if (!response.ok) {
        setStatus({
          kind: "error",
          message: data?.error ?? "Unable to send your message. Please try again.",
        });
        return;
      }

      setValues(INITIAL_VALUES);
      setSubmitted(true);
    } catch {
      setStatus({
        kind: "error",
        message: "We could not connect to the contact service. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {children}
      <DialogContent aria-describedby="contact-dialog-description">
        {submitted ? (
          <div className="grid gap-6 py-6 text-center sm:py-10">
            <div className="mx-auto grid size-14 place-items-center rounded-full border border-brass text-brass">
              <CheckCircle2 className="size-7" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <DialogHeader className="justify-items-center pr-0">
              <DialogTitle className="font-display text-3xl font-medium">Message sent</DialogTitle>
              <DialogDescription id="contact-dialog-description" className="max-w-[38ch]">
                Thank you for reaching out. We have received your message and will be in touch soon.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="justify-center sm:justify-center">
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Close
                </Button>
              </DialogClose>
            </DialogFooter>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-display text-3xl font-medium">
                Send us a message
              </DialogTitle>
              <DialogDescription id="contact-dialog-description">
                Tell us a little about what you are working through, and our team will get back to
                you.
              </DialogDescription>
            </DialogHeader>

            <form
              className="mt-7 grid gap-5"
              onSubmit={handleSubmit}
              noValidate
              aria-busy={isSubmitting}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <ContactField
                  field="fullName"
                  value={values.fullName}
                  error={errors.fullName}
                  onChange={(value) => updateField("fullName", value)}
                  autoComplete="name"
                  placeholder="Jordan Reyes"
                />
                <ContactField
                  field="email"
                  type="email"
                  value={values.email}
                  error={errors.email}
                  onChange={(value) => updateField("email", value)}
                  autoComplete="email"
                  placeholder="jordan@organization.org"
                />
              </div>

              <ContactField
                field="subject"
                value={values.subject}
                error={errors.subject}
                onChange={(value) => updateField("subject", value)}
                placeholder="How can we help?"
              />

              <div className="grid gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-xs uppercase tracking-[0.12em] text-ink-soft"
                >
                  Message
                  <span className="ml-1 text-brass" aria-hidden="true">
                    *
                  </span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={values.message}
                  onChange={(event) => updateField("message", event.target.value)}
                  placeholder="A short note on your current challenge."
                  rows={5}
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className="w-full resize-y rounded-[2px] border border-line-strong bg-paper px-3.5 py-2.5 text-[14.5px] text-ink placeholder:text-ink-soft/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass aria-[invalid=true]:border-red-800"
                />
                <FieldError id="contact-message-error" message={errors.message} />
              </div>

              <div
                className="absolute -left-[10000px] h-px w-px overflow-hidden"
                aria-hidden="true"
              >
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  value={values.website}
                  onChange={(event) =>
                    setValues((current) => ({ ...current, website: event.target.value }))
                  }
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-ink-soft">
                  Required fields are marked with an asterisk.
                </p>
                <Button type="submit" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Sending…" : "Send message"}
                </Button>
              </div>
              {status.kind === "error" ? (
                <p className="text-sm text-red-800" role="alert" aria-live="polite">
                  {status.message}
                </p>
              ) : null}
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
