import { FormEvent } from "react";
import Image from "next/image";
import Reveal from "./Reveal";

// Components
import Section from "./Section";

// Styles
import styles from "../styles/components/contact.module.scss"

export default function Contact() {

    const submitContactForm = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = Object.fromEntries(new FormData(form));
        const errorMessage = "There seems to be a problem sending your message. Please send us your enquiry via email.";

        try {
            const result = await fetch("https://getform.io/f/4fbcb412-43a3-4d8c-af68-61450c235831", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify(data),
            });
            if (!result.ok) return alert(errorMessage);
            form.reset();
            alert("Thank you for your message. We'll get back to you soon!");
        } catch {
            alert(errorMessage);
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
                        <form name="contact-form" id="contact-form" className={styles.form} onSubmit={submitContactForm}>
                            <div className={styles.group}>
                                <label htmlFor="name">Your Name</label>
                                <input type="text" id="name" name="Name" placeholder="Your Name" autoComplete="name" required />
                            </div>
                            <div className={styles.group}>
                                <label htmlFor="email">Your Email</label>
                                <input type="email" id="email" name="Email" placeholder="Your Email" autoComplete="email" required />
                            </div>
                            <div className={styles.group}>
                                <label htmlFor="message">Your Message</label>
                                <textarea id="message" name="Message" placeholder="Your Message" required></textarea>
                            </div>
                            <button type="submit" className={styles.button}>
                                <span>Send Message</span>
                            </button>
                        </form>
                    </div>
                </Reveal>
            </div>
        </Section>
    )
}
