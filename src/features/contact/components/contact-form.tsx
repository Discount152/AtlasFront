"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/ui/form-message";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
      <p className="text-sm leading-relaxed text-muted-foreground">{formNote}</p>
      <form className="space-y-4" onSubmit={handleSubmit} aria-busy={pending}>
        <fieldset disabled={pending} className="space-y-4">
          <div>
            <Label htmlFor="contact-name">{labels.name}</Label>
            <Input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
            />
          </div>
          <div>
            <Label htmlFor="contact-email">{labels.email}</Label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
          </div>
          <div>
            <Label htmlFor="contact-message">{labels.message}</Label>
            <Textarea id="contact-message" name="message" rows={5} required />
          </div>
          <Button type="submit" variant="primary" className="w-full sm:w-auto">
            {pending ? "Sending…" : "Send message"}
          </Button>
        </fieldset>
        {statusMessage ? (
          <FormMessage tone={statusTone === "error" ? "error" : "default"}>
            {statusMessage}
          </FormMessage>
        ) : null}
      </form>
    </div>
  );
}
