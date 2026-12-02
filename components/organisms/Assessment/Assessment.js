import WordReveal from "@/components/atoms/WordReveal/WordReveal";
import styles from "./Assessment.module.css";

const STEPS = [
  ["Você conta o que incomoda", "Pode ser uma linha, uma mancha, um vasinho. Ou só a vontade de começar."],
  ["A Dra. Andréa avalia", "Cada procedimento tem uma indicação diferente. É na avaliação que se vê o que faz sentido."],
  ["Você decide", "Com a indicação explicada, o tratamento é uma escolha sua."],
];

export default function Assessment() {
  return (
    <section className={styles.section} aria-labelledby="a-titulo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/relevo-olho.svg" alt="" width="900" height="1080" loading="lazy" className={styles.art} />
      <h2 id="a-titulo" className={styles.title}><WordReveal text="Nem tudo que você marcar será indicado para você" /></h2>
      <ol className={styles.steps}>
        {STEPS.map(([t, d]) => (
          <li key={t}><h3>{t}</h3><p>{d}</p></li>
        ))}
      </ol>
    </section>
  );
}
