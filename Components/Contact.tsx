import { FormEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";

// Components
import Section from "./Section";

// Styles
import styles from "../styles/components/contact.module.scss"

const statusMessages = {
    idle: "",
    sending: "Sending your message…",
    sent: "Thank you for your message. We'll get back to you soon!",
    error: "There seems to be a problem sending your message. Please send us your enquiry via email.",
};

export default function Contact() {
    const [status, setStatus] = useState<keyof typeof statusMessages>("idle");
    const formRef = useRef<HTMLFormElement>(null);

    // Result of a submission that was not made with fetch
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        if (!params.has("sent") && !params.has("error")) return;
        setStatus(params.has("sent") ? "sent" : "error");
        formRef.current.scrollIntoView({ block: "center" });
    }, []);

    const submitContactForm = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        setStatus("sending");

        try {
            const response = await fetch("/contact.php", {
                method: "POST",
                headers: { Accept: "application/json" },
                body: new FormData(form),
            });
            const result = await response.json();
            if (!response.ok || !result.ok) return setStatus("error");
            form.reset();
            setStatus("sent");
        } catch {
            setStatus("error");
        }
    }


    return (
        <Section
            heading="Get in Touch"
            subheading="Contact Us"
            intro={<p>If you wish to make a <span>positive impact</span>, <span>improve the lives</span> of people, and <span>empower communities </span> to move out of poverty and into prosperity, contact us for a customised  strategic SED and CSI plan you can be proud of.</p>}
        >
            <div className={styles.grid}>
                <Reveal effect="roll" from="left">
                    <div className={styles.image}>
                        <Image src="/images/sections/contact.png" alt="Asante2gether logo" width={600} height={600} />
                    </div>
                </Reveal>
                <Reveal effect="slide" from="right">
                    <div className={styles.contact}>
                        <ul className={styles.details}>
                            <li>
                                <p>
                                    <span>Phone:</span>
                                    <a href="tel:+27823792110">+27 82 379 2110</a>
                                </p>
                            </li>
                            <li>
                                <p>
                                    <span>Email:</span>
                                    <a href="mailto:info@asante2gether.co.za">  info@asante2gether.co.za</a>
                                </p>
                            </li>
                        </ul>
                        <form ref={formRef} name="contact-form" id="contact-form" className={styles.form} action="/contact.php" method="post" onSubmit={submitContactForm}>
                            <div className={styles.group}>
                                <label htmlFor="name">Your Name</label>
                                <input type="text" id="name" name="name" placeholder="Your Name" autoComplete="name" maxLength={100} required />
                            </div>
                            <div className={styles.group}>
                                <label htmlFor="email">Your Email</label>
                                <input type="email" id="email" name="email" placeholder="Your Email" autoComplete="email" maxLength={254} required />
                            </div>
                            <div className={styles.group}>
                                <label htmlFor="message">Your Message</label>
                                <textarea id="message" name="message" placeholder="Your Message" maxLength={5000} required></textarea>
                            </div>
                            {/* Honeypot for bots, hidden from people */}
                            <div className={styles.honeypot} aria-hidden="true">
                                <label htmlFor="website">Leave this field empty</label>
                                <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
                            </div>
                            <button type="submit" className={styles.button} disabled={status === "sending"}>
                                <span>{status === "sending" ? "Sending…" : "Send Message"}</span>
                            </button>
                        </form>
                        <p className={`${styles.status} ${status === "error" ? styles.error : ""}`} role="status" aria-live="polite">
                            {statusMessages[status]}
                        </p>
                        <p id="contact-sent" className={styles.fallback}>{statusMessages.sent}</p>
                        <p id="contact-error" className={`${styles.fallback} ${styles.error}`}>{statusMessages.error}</p>
                        <noscript>
                            <style>{`#contact-sent:target, #contact-error:target { display: block; }`}</style>
                        </noscript>
                    </div>
                </Reveal>
            </div>
        </Section>
    )
}
