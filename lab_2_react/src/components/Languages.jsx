import Section from './Section';

function Languages({ items }) {
  return (
    <Section id="languages" title="Мови">
      <dl className="space-y-3">
        {items.map((lang) => (
          <div key={lang.name} className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-2 dark:bg-slate-800">
            <dt className="font-medium text-slate-800 dark:text-slate-100">{lang.name}</dt>
            <dd className="rounded-md bg-ink px-2.5 py-0.5 text-sm font-semibold text-white dark:bg-accent dark:text-ink">{lang.level}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export default Languages;
