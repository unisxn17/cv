import Section from './Section';

function Projects({ items }) {
  return (
    <Section id="projects" title="Проєкти" className="md:col-span-3">
      {items.length === 0 ? (
        <p className="rounded-lg border-2 border-dashed border-slate-300 p-4 text-center italic text-slate-500">
          Буде додано пізніше.
        </p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {items.map((project) => (
            <li key={project.name} className="rounded-lg bg-slate-50 p-3">{project.name}</li>
          ))}
        </ul>
      )}
    </Section>
  );
}

export default Projects;
