import styles from "../styles/components/loader.module.scss";

export default function Loader() {
    return (
        <div className={styles.loader}>
            {/* The loader is only removed by JavaScript */}
            <noscript>
                <style>{`.${styles.loader} { display: none; }`}</style>
            </noscript>
            <div className={styles.spinner}>
                <div className={styles.dot1}></div>
                <div className={styles.dot2}></div>
            </div>
        </div>
    )
}
