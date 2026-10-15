function About({ paragraphs }) {
  return (
    <section id="about">
      <h2>Про себе</h2>
      {paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </section>
  );
}

export default About;
