import HeroSection from '../components/HeroSection';
import Marquee from '../components/Marquee';

function Home() {
  return (
    <>
      <HeroSection />
      <Marquee />

      <section id="collections" className="collection-preview">
        <p>DISCOVER KRITIMA STUDIO</p>
        <h2>A style for<br />every story.</h2>
      </section>
    </>
  );
}

export default Home;