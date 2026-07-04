"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { contactSchema } from "@/lib/contact-schema";
import { useContactStore } from "@/stores/contact-store";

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

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Button onClick={open} size="lg">
          {site.contactSection.ctaLabel}
        </Button>
        <a href={`mailto:${site.footer.email}`}>{site.footer.email}</a>
      </div>
      {isOpen ? (
        <div
          style={{
            padding: 20,
            borderRadius: 24,
            background: "#fffaf2",
            color: "var(--foreground)",
            display: "grid",
            gap: 14,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 12,
              alignItems: "center",
            }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: 24 }}>{site.contactSection.title}</h3>
              <p style={{ margin: "6px 0 0" }}>{site.contactSection.description}</p>
            </div>
            <Button onClick={close} type="button" variant="ghost">
              Close
            </Button>
          </div>
          <form
            onSubmit={handleSubmit}
            style={{
              display: "grid",
              gap: 12,
            }}
          >
            <input
              value={values.fullName}
              onChange={(event) =>
                setValues((current) => ({ ...current, fullName: event.target.value }))
              }
              placeholder="Full name"
              style={inputStyle}
            />
            <input
              value={values.email}
              onChange={(event) =>
                setValues((current) => ({ ...current, email: event.target.value }))
              }
              placeholder="Email"
              type="email"
              style={inputStyle}
            />
            <input
              value={values.subject}
              onChange={(event) =>
                setValues((current) => ({ ...current, subject: event.target.value }))
              }
              placeholder="Subject"
              style={inputStyle}
            />
            <textarea
              value={values.message}
              onChange={(event) =>
                setValues((current) => ({ ...current, message: event.target.value }))
              }
              placeholder="How can we help?"
              rows={5}
              style={{ ...inputStyle, resize: "vertical" }}
            />
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <Button type="submit">Send Message</Button>
              {status ? <p style={{ margin: 0 }}>{status}</p> : null}
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: 16,
  border: "1px solid var(--border)",
  background: "var(--surface)",
  color: "var(--foreground)",
};
