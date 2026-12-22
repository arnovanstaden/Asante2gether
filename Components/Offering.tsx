import { getImageProps } from "next/image"

// Components
import Section from "./Section";

// Styles
import styles from "../styles/components/offering.module.scss"

export default function Offering() {

    const alt = "Business people shaking hands";
    const { props: mobile } = getImageProps({ src: "/images/sections/offering-mobile.png", width: 768, height: 768, alt, quality: 95 });
    const { props: desktop } = getImageProps({ src: "/images/sections/offering.png", width: 1500, height: 1500, alt, quality: 95 });

    return (
        <Section
            heading="A Holistic &amp; Ecosystemic Approach"
            subheading="Our Offering"
        >
            <div className={styles.grid}>
                <div className={styles.image}>
                    <picture>
                        <source media="(max-width: 768px)" srcSet={mobile.srcSet || mobile.src} width={mobile.width} height={mobile.height} />
                        <img {...desktop} alt={alt} />
                    </picture>
                </div>
            </div>
        </Section>
    )
}
