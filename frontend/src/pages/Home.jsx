import Hero from '../components/sections/Hero.jsx';
import About from '../components/sections/About.jsx';
import Skills from '../components/sections/Skills.jsx';
import Experience from '../components/sections/Experience.jsx';
import Projects from '../components/sections/Projects.jsx';
import Education from '../components/sections/Education.jsx';
import Services from '../components/sections/Services.jsx';
import Contact from '../components/sections/Contact.jsx';
import useSeo from '../hooks/useSeo.js';

export default function Home({ profile }) {
  useSeo();

  return (
    <>
      <Hero profile={profile} />
      <About profile={profile} />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Services />
      <Contact profile={profile} />
    </>
  );
}
