import Section from './Section';

function About({ paragraphs }) {
  return (
    <Section id="about" title="Про себе" className="md:col-span-3">
      <div className="space-y-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
        {paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </Section>
  );
}

export default About;
