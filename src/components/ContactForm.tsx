"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/contact/actions";
import { Field } from "@/components/Field";
import styles from "./ContactForm.module.css";

const initialState: ContactState = {
  submission: 0,
  status: "idle",
  message: "",
  errors: {},
  values: { name: "", email: "", message: "" },
};

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(sendContact, initialState);

  return (
    <form key={state.submission} action={formAction} className={styles.form} noValidate>
      <Field
        id="contact-name"
        name="name"
        label="Name"
        defaultValue={state.values.name}
        error={state.errors.name}
        autoComplete="name"
        disabled={isPending}
      />
      <Field
        id="contact-email"
        name="email"
        label="Email"
        type="email"
        defaultValue={state.values.email}
        error={state.errors.email}
        autoComplete="email"
        disabled={isPending}
      />
      <Field
        id="contact-message"
        name="message"
        label="Message"
        multiline
        rows={5}
        defaultValue={state.values.message}
        error={state.errors.message}
        disabled={isPending}
      />

      <div className={styles.actions}>
        <button type="submit" className="primaryAction" disabled={isPending}>
          {isPending ? "Sending…" : "Send message"}
        </button>
        {isPending ? (
          <p className={styles.status} role="status" aria-live="polite">
            Sending your message.
          </p>
        ) : state.status === "sent" ? (
          <p className={styles.status} role="status" aria-live="polite">
            {state.message}
          </p>
        ) : state.message ? (
          <p className={`${styles.status} ${styles.errorStatus}`} role="alert">
            {state.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
