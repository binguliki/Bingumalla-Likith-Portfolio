import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="relative">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Footer />
      <Navigation />
    </div>
  );
};

export default Index;
