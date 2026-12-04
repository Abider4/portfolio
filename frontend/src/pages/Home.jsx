import Hero from '../components/sections/Hero.jsx';
import About from '../components/sections/About.jsx';
import Skills from '../components/sections/Skills.jsx';
import Experience from '../components/sections/Experience.jsx';
import Projects from '../components/sections/Projects.jsx';
import Services from '../components/sections/Services.jsx';
import CvBand from '../components/sections/CvBand.jsx';
import Contact from '../components/sections/Contact.jsx';
import useSeo from '../hooks/useSeo.js';

export default function Home({ profile }) {
  useSeo('', 'Abider Mifta — Software Engineer and Full-Stack Web Developer from Bishoftu, Ethiopia.');

  return (
    <>
      <Hero profile={profile} />
      <About profile={profile} />
      <Skills />
      <Experience />
      <Projects />
      <Services />
      <CvBand profile={profile} />
      <Contact profile={profile} />
    </>
  );
}
