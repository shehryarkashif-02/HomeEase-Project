import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import HowItWorks from '../components/HowItWorks';
import ServicesPreview from '../components/ServicesPreview';
import WhyChoose from '../components/WhyChoose';
import Footer from '../components/Footer';

function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <ServicesPreview />
      <WhyChoose />
      <Footer />
    </>
  );
}

export default Home;
