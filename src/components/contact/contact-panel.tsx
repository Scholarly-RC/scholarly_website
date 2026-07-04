"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { contactSchema } from "@/lib/contact-schema";
import { useContactStore } from "@/stores/contact-store";

const fieldClass =
  "w-full rounded-[2px] border border-line-strong bg-paper px-3.5 py-2.5 text-[14.5px] text-ink focus:outline-none focus:ring-2 focus:ring-brass";

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  const id = `contact-${label.toLowerCase()}`;
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-xs uppercase tracking-wide text-ink-soft">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={fieldClass}
      />
    </div>
  );
}

export function ContactPanel() {
  const { isOpen, open, close } = useContactStore();
  const [status, setStatus] = useState<string>("");

  const initialValues = useMemo(
    () => ({
      fullName: "",
      email: "",
      subject: "",
      message: "",
    }),
    [],
  );
  const [values, setValues] = useState(initialValues);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = contactSchema.safeParse(values);

    if (!parsed.success) {
      setStatus(parsed.error.issues[0]?.message ?? "Please check the form and try again.");
      return;
    }

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });

    const data = (await response.json()) as { message?: string; error?: string };

    if (!response.ok) {
      setStatus(data.error ?? "Unable to submit the contact form.");
      return;
    }

    setStatus(data.message ?? "Message received.");
    setValues(initialValues);
  }

  if (!isOpen) {
    return (
      <div className="flex flex-wrap items-center gap-4">
        <Button size="lg" onClick={open}>
          {site.contactSection.ctaLabel}
        </Button>
        <a href={`mailto:${site.footer.email}`} className="text-sm text-ink-soft hover:text-brass">
          {site.footer.email}
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-[3px] border border-line-strong bg-paper p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-semibold">{site.contactSection.title}</h3>
          <p className="mt-1 text-sm text-ink-soft">{site.contactSection.description}</p>
        </div>
        <Button type="button" variant="ghost" size="sm" onClick={close}>
          Close
        </Button>
      </div>
      <Field
        label="Name"
        value={values.fullName}
        onChange={(value) => setValues((current) => ({ ...current, fullName: value }))}
        placeholder="Jordan Reyes"
      />
      <Field
        label="Email"
        type="email"
        value={values.email}
        onChange={(value) => setValues((current) => ({ ...current, email: value }))}
        placeholder="jordan@organization.org"
      />
      <Field
        label="Subject"
        value={values.subject}
        onChange={(value) => setValues((current) => ({ ...current, subject: value }))}
        placeholder="What's this about?"
      />
      <div className="grid gap-1.5">
        <label htmlFor="contact-message" className="text-xs uppercase tracking-wide text-ink-soft">
          Message
        </label>
        <textarea
          id="contact-message"
          value={values.message}
          onChange={(event) =>
            setValues((current) => ({ ...current, message: event.target.value }))
          }
          placeholder="A short note on your current challenge."
          rows={4}
          className={fieldClass}
        />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit">Send Message</Button>
        {status ? <p className="text-sm text-ink-soft">{status}</p> : null}
      </div>
    </form>
  );
}
