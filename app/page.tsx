import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Suites from "@/components/Suites";
import Movement from "@/components/Movement";
import Recovery from "@/components/Recovery";
import Retreats from "@/components/Retreats";
import Offers from "@/components/Offers";
import Cafe from "@/components/Cafe";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Suites />
        <Movement />
        <Recovery />
        <Retreats />
        <Offers />
        <Cafe />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
