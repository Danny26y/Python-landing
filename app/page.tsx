import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="bg-white text-gray-900 min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <Footer />
    </main>
  );
}