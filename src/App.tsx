/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SignatureItems from './components/SignatureItems';
import Experience from './components/Experience';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Location from './components/Location';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-[#c49a6c] selection:text-black">
      <Navbar />
      <Hero />
      <About />
      <SignatureItems />
      <Experience />
      <Gallery />
      <Reviews />
      <Location />
      <Footer />
    </main>
  );
}
