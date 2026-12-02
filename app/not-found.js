import ActionLink from "@/components/atoms/ActionLink/ActionLink";

export default function NotFound() {
  return (
    <main style={{ minHeight: "100dvh", display: "grid", alignContent: "center", gap: 24, padding: "var(--gutter)" }}>
      <h1 style={{ fontSize: "var(--t-display)", lineHeight: 0.9, letterSpacing: "-0.04em" }}>Esta página saiu sem deixar linha.</h1>
      <p>O endereço mudou ou nunca existiu.</p>
      <p><ActionLink href="/">Voltar ao início</ActionLink></p>
    </main>
  );
}
