function Education({ items }) {
  return (
    <section id="education">
      <h2>Освіта</h2>
      {items.map((item) => (
        <article key={item.institution}>
          <h3>{item.institution}</h3>
          <p>Спеціальність: {item.specialty}</p>
          <p>Статус: {item.status}</p>
        </article>
      ))}
    </section>
  );
}

export default Education;
