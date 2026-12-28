"use server";

import { Resend } from "resend";

export type ContactState = {
  submission: number;
  status: "idle" | "sent" | "failed";
  message: string;
  errors: Partial<Record<"name" | "email" | "message", string>>;
  values: { name: string; email: string; message: string };
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContact(
  previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const submission = previous.submission + 1;
  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  const errors: ContactState["errors"] = {};

  if (values.name.length < 2 || values.name.length > 100) {
    errors.name = "Enter your name, between 2 and 100 characters.";
  }
  if (!emailPattern.test(values.email) || values.email.length > 254) {
    errors.email = "Enter a valid email address.";
  }
  if (values.message.length < 10 || values.message.length > 4000) {
    errors.message = "Enter a message of at least 10 characters and at most 4000.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      submission,
      status: "idle",
      message: "Check the fields marked below and try again.",
      errors,
      values,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    return {
      submission,
      status: "failed",
      message: "Email delivery is not configured yet. Your text has been kept; please try again later.",
      errors: {},
      values,
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: values.email,
      subject: "Message from the Open contact form",
      text: `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`,
    });

    if (error) {
      throw new Error(error.message);
    }

    return {
      submission,
      status: "sent",
      message: "Your message has been sent. We will reply by email.",
      errors: {},
      values: { name: "", email: "", message: "" },
    };
  } catch {
    return {
      submission,
      status: "failed",
      message: "We could not send your message. Your text has been kept; please try again.",
      errors: {},
      values,
    };
  }
}
