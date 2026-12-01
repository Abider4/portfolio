import useTyping from '../hooks/useTyping.js';

export default function Hero() {
  const typed = useTyping(['Developer', 'Freelancer']);

  return (
    <section id="hero" className="hero section dark-background">
      <img src="/assets/img/bg_1.jpg" alt="" />
      <div className="container">
        <h2>Abyder Mifta</h2>
        <p>
          I'm <span className="typed">{typed}</span>
          <span className="typed-cursor typed-cursor--blink" aria-hidden="true"></span>
        </p>
      </div>
    </section>
  );
}
