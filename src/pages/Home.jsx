import Hero from "../components/Home/Hero";
import Services from "../components/Home/Services";
import HomeAbout from "../components/Home/HomeAbout";
import Stats from "../components/Home/Stats";
import WhyChoose from "../components/Home/WhyChoose";
import Products from "../components/Home/Products";
import Projects from "../components/Home/Projects";


function Home() {
  return (
    <>
      <Hero />
      <Services />
      <HomeAbout />
      <Stats />
      <WhyChoose />
      <Products />
      <Projects />
      
    </>
  );
}

export default Home;