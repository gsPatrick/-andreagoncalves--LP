import DemoBar from "@/components/organisms/DemoBar/DemoBar";
import NavBar from "@/components/organisms/NavBar/NavBar";
import Hero from "@/components/organisms/Hero/Hero";
import Reviews from "@/components/organisms/Reviews/Reviews";
import Treatments from "@/components/organisms/Treatments/Treatments";
import Assessment from "@/components/organisms/Assessment/Assessment";
import Credentials from "@/components/organisms/Credentials/Credentials";
import Contact from "@/components/organisms/Contact/Contact";
import Footer from "@/components/organisms/Footer/Footer";

export default function Page() {
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <DemoBar />
      <NavBar />
      <main id="conteudo">
        <Hero />
        <Reviews />
        <Credentials />
        <Treatments />
        <Assessment />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
