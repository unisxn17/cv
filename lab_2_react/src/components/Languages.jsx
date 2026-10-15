function Languages({ items }) {
  return (
    <section id="languages">
      <h2>Мови</h2>
      <dl>
        {items.map((lang) => (
          <div key={lang.name}>
            <dt>{lang.name}</dt>
            <dd>{lang.level}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default Languages;
