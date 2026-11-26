import ExternalLink from './ExternalLink';
import Section from './Section';

function Experience({ jobs }) {
  return (
    <Section id="experience" title="Досвід роботи" className="md:col-span-3">
      {jobs.map((job) => (
        <article key={job.role}>
          <h3 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">{job.role}</h3>
          <ol className="relative space-y-4 border-l-2 border-slate-200 pl-6 dark:border-slate-700">
            {job.tasks.map((task) => (
              <li key={task.text} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-accent dark:border-slate-900 ring-2 ring-accent" />
                <p className="text-slate-700 dark:text-slate-300">{task.text}</p>
                {task.links.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {task.links.map((domain) => (
                      <ExternalLink key={domain} href={`https://${domain}`}>{domain}</ExternalLink>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </article>
      ))}
    </Section>
  );
}

export default Experience;
