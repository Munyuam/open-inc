import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { PageBanner } from "@/components/PageBanner";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { ContactIllustration } from "@/components/illustrations/SiteIllustrations";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send a message to Open, and what to expect after you get in touch.",
};

const nextSteps = [
  {
    title: "We read your message",
    text: "A person on the team reads what you send and checks whether we are the right fit for the work.",
  },
  {
    title: "We arrange a short conversation",
    text: "If the problem is a good match, we agree a time to talk through the people involved, the constraints and the rough size of the task.",
  },
  {
    title: "You receive a written next step",
    text: "After the conversation we send a short summary of what we heard and what we suggest doing next, so you have something concrete to consider.",
  },
];

const details: { label: string; value: string; href?: string }[] = [
  {
    label: "Email",
    value: "manyumasichinga66@gmail.com",
    href: "mailto:manyumasichinga66@gmail.com",
  },
  { label: "Phone", value: "+265 982902705", href: "tel:+265982902705" },
  { label: "Location", value: "Blantyre, Malawi" },
];

export default function ContactPage() {
  return (
    <>
      <Header current="/contact" />
      <main id="main" tabIndex={-1}>
        <PageBanner
          title="Contact"
          lead="Describe the problem, who will use it, and any deadline or constraint. We read every message and reply by email with a clear next step."
          visual={<ContactIllustration className="visual" />}
        />

        <section className="band bandWhite" aria-labelledby="message-heading">
          <div className="container grid">
            <div className="sectionHead">
              <span className="eyebrow">Send a message</span>
              <h2 id="message-heading">Start the conversation</h2>
              <p className="lead">
                Use the form for a new project, a question about our products, or
                a note about work already running.
              </p>
            </div>
            <Reveal className={styles.formPanel}>
              <ContactForm />
            </Reveal>
            <Reveal className={`panel panelSand ${styles.detailsPanel}`}>
              <aside aria-labelledby="details-heading">
                <h3 id="details-heading">Other ways to reach us</h3>
                <dl className={styles.details}>
                  {details.map((item) => (
                    <div key={item.label}>
                      <dt>{item.label}</dt>
                      <dd>
                        {item.href ? (
                          <a href={item.href}>{item.value}</a>
                        ) : (
                          item.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </Reveal>
          </div>
        </section>

        <section className="band bandSand" aria-labelledby="next-heading">
          <div className="container grid">
            <div className="sectionHead">
              <span className="eyebrow">Process</span>
              <h2 id="next-heading">What happens next</h2>
            </div>
            <Reveal className={styles.stepsWrap}>
              <ol className={`grid ${styles.steps}`}>
                {nextSteps.map((item, index) => (
                  <li key={item.title} className={styles.step}>
                    <span className={styles.number}>{`0${index + 1}`}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
