import styles from "./Credentials.module.css";

export default function Credentials() {
  return (
    <section id="formacao" className={styles.section} aria-labelledby="f-titulo">
      <h2 id="f-titulo" className={styles.title}>Quem vai olhar para o seu rosto</h2>
      <figure className={styles.photo}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/fotos/retrato.webp" alt="Retrato da Dra. Andréa Gonçalves em frente a uma janela com árvores" width="640" height="716" loading="lazy" />
        <figcaption>Dra. Andréa Gonçalves</figcaption>
      </figure>
      <blockquote className={styles.quote}>
        <p>“… meu consultório não tem metas para bater, meu compromisso é com você.”</p>
        <footer>Dra. Andréa, no Instagram</footer>
      </blockquote>
      <dl className={styles.list}>
        <div><dt>Pesquisa</dt><dd>Doutora em Biotecnologia</dd></div>
        <div><dt>Profissão</dt><dd>Biomédica há 12 anos</dd></div>
        <div><dt>Ensino</dt><dd>Professora de pós‑graduação</dd></div>
        <div><dt>Registro</dt><dd>CRBM <mark>[FALTA: número]</mark></dd></div>
      </dl>
    </section>
  );
}
