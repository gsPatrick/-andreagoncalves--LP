import ActionLink from "@/components/atoms/ActionLink/ActionLink";
import { whatsappLink } from "@/lib/content";
import styles from "./NavBar.module.css";

/* O nome vai em texto: a Dra. Andréa já tem marca (lótus). Falta o arquivo. */
export default function NavBar() {
  return (
    <header className={styles.bar}>
      <a href="#conteudo" className={styles.brand}>
        Dra. Andréa Gonçalves
        <span>Biomédica esteta</span>
      </a>
      <nav aria-label="Principal" className={styles.nav}>
        <a href="#formacao">Dra. Andréa</a>
        <a href="#tratamentos">Tratamentos</a>
        <a href="#endereco">Consultório</a>
      </nav>
      <ActionLink href={whatsappLink()} external tone="line" className={styles.cta}>Agendar avaliação</ActionLink>
    </header>
  );
}
