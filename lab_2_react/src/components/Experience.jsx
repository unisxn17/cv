import ExternalLink from './ExternalLink';

function Experience({ jobs }) {
  return (
    <section id="experience">
      <h2>Досвід роботи</h2>
      {jobs.map((job) => (
        <article key={job.role}>
          <h3>{job.role}</h3>
          <ul>
            {job.tasks.map((task) => (
              <li key={task.text}>
                {task.text}
                {task.links.length > 0 && ': '}
                {task.links.map((domain, i) => (
                  <span key={domain}>
                    {i > 0 && ', '}
                    <ExternalLink href={`https://${domain}`}>{domain}</ExternalLink>
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}

export default Experience;
