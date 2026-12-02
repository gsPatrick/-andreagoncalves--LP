import styles from "./DemoBar.module.css";

export default function DemoBar() {
  return (
    <aside className={styles.bar} aria-label="Aviso">
      <p>Demonstração: esta é uma proposta, não o site oficial. Feita por <a href="https://www.codebypatrick.dev/">codebypatrick.dev</a></p>
    </aside>
  );
}
