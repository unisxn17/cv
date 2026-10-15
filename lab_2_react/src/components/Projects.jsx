function Projects({ items }) {
  return (
    <section id="projects">
      <h2>Проєкти</h2>
      {items.length === 0 ? (
        <p>Буде додано пізніше.</p>
      ) : (
        <ul>
          {items.map((project) => (
            <li key={project.name}>{project.name}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Projects;
