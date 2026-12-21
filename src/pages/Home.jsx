import HeroSection from '../components/home/HeroSection';
import Marquee from '../components/home/Marquee';
import NewArrivals from '../components/home/NewArrivals';
import ShopTheLook from '../components/home/ShopTheLook';
import StyleFinder from '../components/home/StyleFinder';
import Newsletter from '../components/home/Newsletter';
import Footer from '../components/layout/Footer';

function Home() {
  return (
    <>
      <HeroSection/>
      <Marquee/>
      <NewArrivals/>
      <ShopTheLook/>
      <StyleFinder/>
      <Newsletter/>
      <Footer/>
    </>
  );
}
export default Home;