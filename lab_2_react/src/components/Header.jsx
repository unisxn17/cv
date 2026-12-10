import ExternalLink from './ExternalLink';

function Header({ person, theme, onToggleTheme }) {
  const contacts = [
    { icon: '✉', label: person.email, href: `mailto:${person.email}` },
    { icon: '☎', label: person.phone, href: `tel:${person.phone}` },
  ];

  return (
    <header className="border-b-4 border-accent bg-gradient-to-br from-teal-900 to-teal-700 text-white shadow-lg dark:from-slate-950 dark:to-ink">
      <div className="relative mx-auto flex max-w-5xl flex-col gap-6 px-6 py-12 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={onToggleTheme}
          className="absolute right-6 top-4 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold ring-1 ring-white/30 transition hover:bg-accent hover:text-ink"
        >
          {theme === 'dark' ? '☀️ Денна тема' : '🌙 Нічна тема'}
        </button>
        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 border-accent bg-white/10 text-3xl font-extrabold tracking-widest">
          ТМ
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{person.name}</h1>
          <p className="mt-2 text-lg text-teal-100">{person.title}</p>
          <address className="mt-5 not-italic">
            <ul className="flex flex-wrap gap-3 text-sm">
              {contacts.map((c) => (
                <li key={c.href}>
                  <a
                    href={c.href}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 ring-1 ring-white/20 transition hover:scale-105 hover:bg-accent hover:text-ink"
                  >
                    <span>{c.icon}</span>
                    {c.label}
                  </a>
                </li>
              ))}
              <li className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 ring-1 ring-white/20">
                Telegram:
                <ExternalLink href={`https://t.me/${person.telegram}`} tone="dark">
                  @{person.telegram}
                </ExternalLink>
              </li>
              <li className="inline-flex items-center rounded-full px-4 py-1.5 text-teal-100">
                📍 {person.location} · {person.age} років
              </li>
            </ul>
          </address>
        </div>
      </div>
    </header>
  );
}

export default Header;
