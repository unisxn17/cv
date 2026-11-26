import ExternalLink from './ExternalLink';
import Section from './Section';

function Skills({ skills, practice }) {
  return (
    <Section id="skills" title="Технічні навички" className="md:col-span-2">
      <ul className="grid gap-2 sm:grid-cols-2">
        {skills.map((skill) => (
          <li
            key={skill}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm transition hover:border-accent hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-teal-950"
          >
            {skill}
          </li>
        ))}
      </ul>

      <h3 className="mb-3 mt-6 text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
        Самостійне навчання та практика
      </h3>
      <ul className="space-y-3">
        {practice.map((platform) => (
          <li key={platform.name} className="border-l-2 border-accent pl-3">
            <ExternalLink href={platform.url}>{platform.name}</ExternalLink>
            {platform.note && (
              <span className="ml-2 rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">{platform.note}</span>
            )}
            {platform.topics && (
              <div className="mt-2 flex flex-wrap gap-2">
                {platform.topics.map((topic) => (
                  <span key={topic} className="rounded-full bg-ink/5 px-3 py-1 text-xs text-ink dark:bg-white/10 dark:text-teal-100">
                    {topic}
                  </span>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default Skills;
