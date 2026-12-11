"use client";
import styles from "./contact.module.css";
import { FC, useState } from "react";
import { useForm } from "react-hook-form";
import { sendEmail } from "@/utils/send-email";

export type FormData = {
  name: string;
  email: string;
  message: string;
  // Spam trap: hidden from people, bots tend to fill it in.
  website?: string;
};

const Contact: FC = () => {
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
          : "Something went wrong. Please try again."
      );
      setStatus("error");
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.leftSide}>
        <h1>Let&apos;s Get in Touch</h1>
        <p>
          Whether you have a question or a project idea, feel free to drop a
          message. We will get back to you as soon as possible!
        </p>
        <p>You can also reach us via email directly at:</p>
        {/* <p> */}
        <a href="mailto:ibaconstruction23@gmail.com">
          ibaconstruction23@gmail.com
        </a>
        {/* </p> */}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className={styles.contactForm}>
        <div>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            placeholder="Your name"
            {...register("name", { required: true })}
          />
        </div>

        <div>
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            placeholder="you@example.com"
            {...register("email", { required: true })}
          />
        </div>

        <div>
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            rows={4}
            placeholder="Type your message..."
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

        <div>
          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Submit"}
          </button>
        </div>

        {status === "success" && (
          <p className={styles.success}>Message sent successfully!</p>
        )}
        {status === "error" && (
          <p className={styles.error}>{errorMessage}</p>
        )}
      </form>
    </div>
  );
};

export default Contact;
