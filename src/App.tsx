import { Hero } from "./components/Hero";

import { Nav } from "./components/Nav";

import { Projects } from "./components/Projects";

import { Footer } from "./components/Footer";
import { About } from "./components/About";
import { Stack } from "./components/Stack";
import { Experience } from "./components/Experience";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/contacts";
// import { EducationCerts } from "./components/EducationCerts";

function App() {
  return (
    <div className="app">
      <Nav />
      <Hero />
      <About />
      <Stack />
      <Projects />
      {/* <EducationCerts /> */}
      <Experience />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
