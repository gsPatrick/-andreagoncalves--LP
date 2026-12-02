import ActionLink from "@/components/atoms/ActionLink/ActionLink";
import { INSTAGRAM, MAPS, PHONE_LABEL, whatsappLink } from "@/lib/content";
import styles from "./Contact.module.css";

const ROOMS = [
  ["procedimento", "Sala de procedimento", "Cadeira de procedimento, espelho oval e parede ripada", 792, 1408],
  ["conversa", "Sala de avaliação", "Mesa branca, duas cadeiras e luminárias na parede", 792, 1408],
  ["espera", "Sala de espera", "Poltronas cor de caramelo e arandelas acesas", 660, 1173],
];

export default function Contact() {
  return (
    <section id="endereco" className={styles.section} aria-labelledby="c-titulo">
      <div className={styles.head}>
        <h2 id="c-titulo" className={styles.title}>Marabá Center, sala 508</h2>
        <p>O consultório mudou em setembro de 2026. É o mesmo prédio, agora no 5º andar.</p>
      </div>
      <ul className={styles.rooms}>
        {ROOMS.map(([f, name, alt, w, h]) => (
          <li key={f}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/fotos/${f}.webp`} alt={alt} width={w} height={h} loading="lazy" />
            <p>{name}</p>
          </li>
        ))}
      </ul>
      <div className={styles.grid}>
        <address className={styles.block}>
          <h3>Endereço</h3>
          <p>Praça Camacã, 94, 5º andar, sala 508<br />Centro, Itabuna, BA, 45600-190</p>
        </address>
        <div className={styles.block}>
          <h3>Horário</h3>
          <p>Segunda a sexta, 9h às 19h<br />Só com hora marcada</p>
        </div>
        <div className={styles.block}>
          <h3>No local</h3>
          <p>Entrada acessível para cadeira de rodas<br />Wi-Fi gratuito</p>
        </div>
        <div className={styles.block}>
          <h3>Pagamento</h3>
          <p>Crédito e débito<br />Aproximação pelo celular</p>
        </div>
        <div className={styles.block}>
          <h3>Contato</h3>
          <p>{PHONE_LABEL}</p>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">@andreags.biomedica</a>
        </div>
      </div>
      <figure className={styles.map}>
        <div className={styles.frame}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/mapa.svg" alt="Mapa do centro de Itabuna: o Marabá Center fica ao lado da praça e perto do Rio Cachoeira" width="1200" height="820" loading="lazy" />
        </div>
        <figcaption>
          <p>No centro, ao lado da praça e perto do Rio Cachoeira.</p>
          <a href={MAPS} target="_blank" rel="noopener noreferrer">Traçar rota até o Marabá Center</a>
          <ActionLink href={whatsappLink()} external size="lg" className={styles.cta}>Agendar avaliação</ActionLink>
          <small>Mapa: © colaboradores do <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a></small>
        </figcaption>
      </figure>
    </section>
  );
}
