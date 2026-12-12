"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { sendEmail } from "@/utils/send-email";
import styles from "./contact.module.css";

export type FormData = {
  name: string;
  email: string;
  message: string;
  // Spam trap: hidden from people, bots tend to fill it in.
  website?: string;
};

export default function ContactForm() {
  const { register, handleSubmit, reset } = useForm<FormData>();
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const onSubmit = async (data: FormData) => {
    setStatus("sending");

    try {
      await sendEmail(data);
      setStatus("success");
      reset();
    } catch (error) {
      console.error("Error sending email:", error);
      setErrorMessage(
        error instanceof Error && error.message
          ? error.message
          : "Something went wrong. Please try again.",
      );
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          placeholder="Your name"
          autoComplete="name"
          {...register("name", { required: true })}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="email">Email address</label>
        <input
          type="email"
          id="email"
          placeholder="you@example.com"
          autoComplete="email"
          {...register("email", { required: true })}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          rows={6}
          placeholder="Tell us about your project..."
          {...register("message", { required: true })}
        ></textarea>
      </div>

      <div className={styles.hpField} aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <button type="submit" className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send message"}
      </button>

      <div aria-live="polite">
        {status === "success" && (
          <p className={styles.success}>
            Message sent. We&apos;ll get back to you soon.
          </p>
        )}
        {status === "error" && <p className={styles.error}>{errorMessage}</p>}
      </div>
    </form>
  );
}
