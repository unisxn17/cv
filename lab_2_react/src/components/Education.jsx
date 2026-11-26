import Section from './Section';

function Education({ items }) {
  return (
    <Section id="education" title="Освіта">
      {items.map((item) => (
        <article key={item.institution} className="space-y-2">
          <h3 className="font-serif text-lg font-semibold leading-snug text-slate-900 dark:text-white">
            {item.institution}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Спеціальність: <span className="font-medium text-slate-800 dark:text-slate-200">{item.specialty}</span>
          </p>
          <span className="inline-block rounded-full bg-teal-50 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-teal-700 ring-1 ring-teal-200 dark:bg-teal-950 dark:text-teal-300 dark:ring-teal-800">
            {item.status}
          </span>
        </article>
      ))}
    </Section>
  );
}

export default Education;
