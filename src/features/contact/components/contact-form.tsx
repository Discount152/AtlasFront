"use client";

import { useState } from "react";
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

/**
 * UI-only contact form. Submissions are not sent—wire a server action, API route,
 * or third-party provider in a future sprint.
 */
export function ContactForm({ labels, formNote, className }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className={cn("space-y-6", className)}>
      <p className="text-sm text-muted-foreground">{formNote}</p>
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
        noValidate
      >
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
          />
        </div>
        <Button type="submit" variant="primary">
          Send message
        </Button>
        {submitted ? (
          <p className="text-sm text-muted-foreground" role="status">
            Thanks—this demo does not transmit data. Connect a backend when you
            are ready.
          </p>
        ) : null}
      </form>
    </div>
  );
}
