import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Products } from '@/components/Products';
import { Services } from '@/components/Services';
import { Advantage } from '@/components/Advantage';
import { Process } from '@/components/Process';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { CursorDroplet } from '@/components/CursorDroplet';
import { ScrollProgress } from '@/components/ScrollProgress';

function App() {
  return (
    <div className="relative">
      <CursorDroplet />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <Services />
        <Advantage />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
