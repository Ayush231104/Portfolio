"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";

interface ContactFormProps {
  emailFallback: string;
}

const inputClass =
  "mt-1.5 block w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder-subtle transition-colors duration-150 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";
const labelClass = "block text-sm font-medium text-muted";

export function ContactForm({ emailFallback }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): boolean {
    const next: typeof errors = {};
    if (!name.trim()) next.name = "Name is required.";
    if (!email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email.";
    if (!message.trim()) next.message = "Message is required.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setName(""); setEmail(""); setMessage(""); setErrors({});
  }

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-3 rounded-2xl border border-accent/30 bg-accent-muted p-10 text-center"
        role="status" aria-live="polite">
        <span className="text-3xl">✅</span>
        <p className="text-lg font-semibold text-foreground">Message sent!</p>
        <p className="text-sm text-muted">I&apos;ll get back to you soon.</p>
        <button onClick={() => setSubmitted(false)} className="mt-2 text-xs text-accent underline hover:text-accent-hover">
          Send another
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>Name</label>
          <input id="contact-name" type="text" value={name} onChange={(e) => setName(e.target.value)}
            placeholder="Your name" className={inputClass} autoComplete="name"
            aria-required="true" aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "contact-name-error" : undefined} />
          {errors.name && <p id="contact-name-error" className="mt-1 text-xs text-red-500" role="alert">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>Email</label>
          <input id="contact-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com" className={inputClass} autoComplete="email"
            aria-required="true" aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "contact-email-error" : undefined} />
          {errors.email && <p id="contact-email-error" className="mt-1 text-xs text-red-500" role="alert">{errors.email}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className={labelClass}>Message</label>
        <textarea id="contact-message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)}
          placeholder="Hi, I'd like to discuss..." className={inputClass}
          aria-required="true" aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined} />
        {errors.message && <p id="contact-message-error" className="mt-1 text-xs text-red-500" role="alert">{errors.message}</p>}
      </div>
      <motion.button type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-fg shadow-lg shadow-accent/20 transition-colors hover:bg-accent-hover sm:w-auto sm:px-8"
        whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
        Send Message
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      </motion.button>
      <p className="text-xs text-subtle">
        Or email me directly at{" "}
        <a href={`mailto:${emailFallback}`} className="text-accent hover:text-accent-hover">{emailFallback}</a>
      </p>
    </form>
  );
}
