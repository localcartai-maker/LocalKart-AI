import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Categories from "../components/Categories";
import Deals from "../components/Deals";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <Deals/>
<Stats />
    </>
  );
}

export default Home;