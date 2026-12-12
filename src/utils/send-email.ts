import type { FormData } from "@/app/contact/ContactForm";

// Sends the contact form to the API route. Resolves only when the server
// confirms the email was sent; otherwise throws with the server's message.
export async function sendEmail(data: FormData): Promise<void> {
  const res = await fetch("/api/email", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.error ?? "Failed to send message.");
  }
}
