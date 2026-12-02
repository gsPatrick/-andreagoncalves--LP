import { REVIEWS, REVIEWS_URL } from "@/lib/content";
import styles from "./Reviews.module.css";

const STAR = "M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6l-5.2 2.9L6 11.7l-4.4-4 5.9-.7z";

function Stars({ className }) {
  return (
    <svg className={className} viewBox="0 0 108 20" role="img" aria-label="5 de 5 estrelas">
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={STAR} transform={`translate(${i * 22} 0)`} />)}
    </svg>
  );
}

export default function Reviews() {
  return (
    <section className={styles.section} aria-labelledby="av-titulo">
      <div className={styles.score}>
        <h2 id="av-titulo">Quem já foi recomenda</h2>
        <p className={styles.number}>5,0</p>
        <Stars className={styles.big} />
        <p className={styles.total}>290 avaliações no Google</p>
        <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer">Ler todas no Google</a>
      </div>
      <ul className={styles.list}>
        {REVIEWS.map(([name, text]) => (
          <li key={name}>
            <Stars className={styles.small} />
            <blockquote>“{text}”</blockquote>
            <p>{name}</p>
          </li>
        ))}
      </ul>
      <p className={styles.source}>Nota e comentários do perfil no Google, vistos em 2 de dezembro de 2026. Alguns são trechos.</p>
    </section>
  );
}
