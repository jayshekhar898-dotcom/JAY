/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import StarsCanvas from "./components/canvas/Stars";
import ThemeSwitcher from "./components/ThemeSwitcher";
import AudioPlayer from "./components/AudioPlayer";
import Chatbot from "./components/Chatbot";

export default function App() {
  return (
    <div className="relative z-0 bg-primary transition-colors duration-500">
      <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
        <Navbar />
        <Hero />
      </div>
      <About />
      <Experience />
      <div className="relative z-0">
        <Contact />
        <StarsCanvas />
      </div>
      
      <ThemeSwitcher />
      <AudioPlayer />
      <Chatbot />
    </div>
  );
}
