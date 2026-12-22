import { Parallax } from 'react-parallax';
import Reveal from "./Reveal";

// Styles
import styles from "../styles/components/quote.module.scss";

interface IQuote {
    index: number;
    text: string;
    source: string;
}

export default function Quote({ index, text, source }: IQuote) {
    return (
        <Parallax strength={250} bgImage={`/images/sections/quote${index}.webp`} bgImageAlt="Children's Hands">
            <section className={styles.quote}>
                <Reveal effect="roll" from="bottom">
                    <div className={styles.circle}>
                        <i className="icon-quotes-left"></i>
                        <p className={styles.text}>{text}</p>
                        <p className={styles.source}>{source}</p>
                    </div>
                </Reveal>
            </section>
        </Parallax>
    )
}
