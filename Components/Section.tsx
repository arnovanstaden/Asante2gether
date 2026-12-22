import Reveal from "./Reveal";

// Styles
import styles from "../styles/components/section.module.scss";

interface ISection {
    children: React.ReactNode;
    heading: string;
    subheading: string;
    intro?: React.ReactNode;
}

export default function Section(props: ISection) {

    return (
        <section className={styles.section}>
            <div className="container">
                <header className={styles.heading}>
                    <div>
                        <Reveal from="top">
                            <h1>{props.subheading}</h1>
                        </Reveal>
                        <h2>{props.heading}</h2>
                    </div>
                    {props.intro}
                </header>
                <div className={styles.content}>
                    {props.children}
                </div>
            </div>
        </section>
    )
}
