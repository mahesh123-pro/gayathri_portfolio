"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
const fields = [
  { name: "name", label: "Your name", autocomplete: "name", type: "text" },
  { name: "email", label: "Email address", autocomplete: "email", type: "email" },
  { name: "subject", label: "What’s on your mind?", autocomplete: "off", type: "text" },
] as const;
export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<{ kind: "success" | "error"; message: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "", website: "", startedAt: 1 },
    shouldFocusError: true,
  });
  useEffect(() => {
    setValue("startedAt", Date.now());
  }, [setValue, status]);
  async function send(data: ContactInput) {
    setStatus(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        setStatus({
          kind: "error",
          message: result.error || "Sending failed. Please use the email link.",
        });
        return;
      }
      setStatus({ kind: "success", message: result.message });
      reset({
        ...data,
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "",
        startedAt: 1,
      });
    } catch {
      setStatus({
        kind: "error",
        message: "The message could not be sent. Check your connection or use the email link.",
      });
    }
  }
  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit(send)}
      noValidate
      aria-label="Contact Gayathri"
    >
      <div className="form-grid">
        {fields.map((field) => (
          <div className={`field ${field.name === "subject" ? "field-wide" : ""}`} key={field.name}>
            <label htmlFor={field.name}>{field.label}</label>
            <input
              id={field.name}
              type={field.type}
              autoComplete={field.autocomplete}
              required
              maxLength={field.name === "name" ? 100 : field.name === "email" ? 254 : 160}
              {...register(field.name)}
              aria-invalid={Boolean(errors[field.name])}
              aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
            />
            {errors[field.name] && (
              <p className="field-error" role="alert" id={`${field.name}-error`}>
                {errors[field.name]?.message}
              </p>
            )}
          </div>
        ))}
        <div className="field field-wide">
          <label htmlFor="message">Your message</label>
          <textarea
            id="message"
            required
            maxLength={5000}
            {...register("message")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <p id="message-error" className="field-error" role="alert">
              {errors.message.message}
            </p>
          )}
        </div>
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <input type="hidden" {...register("startedAt", { valueAsNumber: true })} />
      <button type="submit" className="button" disabled={isSubmitting}>
        {isSubmitting ? "Sending your message…" : "Send message"}
      </button>
      {isSubmitting && <div className="contact-loading" aria-hidden="true" />}
      {status && (
        <p
          className={`form-status ${status.kind}`}
          role={status.kind === "error" ? "alert" : "status"}
        >
          {status.message}
          {status.kind === "error" && (
            <>
              {" "}
              <a href={`mailto:${email}`}>Send an email instead.</a>
            </>
          )}
        </p>
      )}
      <p className="form-caption">
        Your message goes directly to my inbox. Please keep confidential information out of the
        form. <Link href="/privacy">Privacy details</Link>
      </p>
    </form>
  );
}
