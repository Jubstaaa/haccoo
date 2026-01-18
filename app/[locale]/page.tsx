import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Team } from "./components/Team";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";




export default function Home() {

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
