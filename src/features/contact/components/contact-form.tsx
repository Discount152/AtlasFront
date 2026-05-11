"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

type ContactFormLabels = {
  name: string;
  email: string;
  message: string;
};

type ContactFormProps = {
  labels: ContactFormLabels;
  formNote: string;
  className?: string;
};

const fieldClass =
  "mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring";

type ContactApiNotConfigured = {
  ok?: boolean;
  code?: string;
  message?: string;
};

/**
 * Posts to `/api/contact`. Delivery is a stub (501) until a provider is wired;
 * the UI never shows fake success.
 */
export function ContactForm({ labels, formNote, className }: ContactFormProps) {
  const [pending, setPending] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusTone, setStatusTone] = useState<"error" | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatusMessage(null);
    setStatusTone(null);

    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    setPending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      let data: ContactApiNotConfigured | null = null;
      try {
        data = (await response.json()) as ContactApiNotConfigured;
      } catch {
        data = null;
      }

      if (
        response.status === 501 &&
        data?.code === "CONTACT_DELIVERY_NOT_CONFIGURED"
      ) {
        setStatusTone("error");
        setStatusMessage(
          "Contact form delivery is not configured in this starter yet.",
        );
        return;
      }

      if (!response.ok) {
        setStatusTone("error");
        setStatusMessage(
          typeof data?.message === "string"
            ? data.message
            : "Something went wrong. Please try again.",
        );
        return;
      }

      // Reserved for a future configured success path (real delivery).
      setStatusTone(null);
      setStatusMessage(null);
    } catch {
      setStatusTone("error");
      setStatusMessage(
        "Could not reach the server. Check your connection and try again.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div className={cn("space-y-6", className)}>
      <p className="text-sm text-muted-foreground">{formNote}</p>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="contact-name"
            className="text-sm font-medium text-foreground"
          >
            {labels.name}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            className={fieldClass}
            required
            disabled={pending}
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="text-sm font-medium text-foreground"
          >
            {labels.email}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            required
            disabled={pending}
          />
        </div>
        <div>
          <label
            htmlFor="contact-message"
            className="text-sm font-medium text-foreground"
          >
            {labels.message}
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            className={cn(fieldClass, "resize-y")}
            required
            disabled={pending}
          />
        </div>
        <Button type="submit" variant="primary" disabled={pending}>
          {pending ? "Sending…" : "Send message"}
        </Button>
        {statusMessage ? (
          <p
            className={cn(
              "text-sm",
              statusTone === "error"
                ? "text-destructive"
                : "text-muted-foreground",
            )}
            role="status"
            aria-live="polite"
          >
            {statusMessage}
          </p>
        ) : null}
      </form>
    </div>
  );
}
