"use client";

import { useState } from "react";
import ActionLink from "@/components/atoms/ActionLink/ActionLink";
import TreatmentGroup from "@/components/molecules/TreatmentGroup/TreatmentGroup";
import { AREAS, whatsappLink } from "@/lib/content";
import styles from "./Treatments.module.css";

export default function Treatments() {
  const [picked, setPicked] = useState([]);
  const toggle = (k) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));
  const n = picked.length;

  return (
    <section id="tratamentos" className={styles.section} aria-labelledby="t-titulo">
      <div className={styles.head}>
        <h2 id="t-titulo">Marque o que te interessa</h2>
        <p>Sua lista vira uma mensagem pronta no WhatsApp. Não sabe o nome do tratamento? Agende sem marcar nada.</p>
      </div>
      <form onSubmit={(e) => e.preventDefault()}>
        {AREAS.map((a) => <TreatmentGroup key={a.id} area={a} picked={picked} onToggle={toggle} />)}
      </form>
      <p className={styles.sr} aria-live="polite">{n ? `${n} ${n === 1 ? "item" : "itens"} na sua lista` : ""}</p>
      <div className={styles.tray} data-open={n > 0 || undefined} inert={n ? undefined : ""}>
        <p className={styles.sum}><strong>{n} {n === 1 ? "item" : "itens"}</strong><span>{picked.map((p) => p.split(": ")[1]).join(", ")}</span></p>
        <button type="button" className={styles.clear} onClick={() => setPicked([])}>Limpar</button>
        <ActionLink href={whatsappLink(picked)} external>Agendar avaliação</ActionLink>
      </div>
    </section>
  );
}
