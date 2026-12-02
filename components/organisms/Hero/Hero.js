import ActionLink from "@/components/atoms/ActionLink/ActionLink";
import { whatsappLink } from "@/lib/content";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <h1 className={styles.title}>Rejuvenescer sem deixar de parecer você</h1>
        <div className={styles.side}>
          <p className={styles.lead}>Estética facial, corporal e capilar em Itabuna. A Dra. Andréa avalia antes de indicar.</p>
          <ActionLink href={whatsappLink()} external size="lg">Agendar avaliação</ActionLink>
          <p className={styles.note}>Abre o WhatsApp. Você revisa antes de enviar.</p>
        </div>
      </div>
      <figure className={styles.photo}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/fotos/hero.webp" alt="Dra. Andréa Gonçalves sorrindo, de jaleco branco, no consultório" width="1080" height="790" fetchPriority="high" />
      </figure>
    </section>
  );
}
