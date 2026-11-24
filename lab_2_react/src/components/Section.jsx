// Спільна "картка" для всіх розділів резюме
function Section({ id, title, className = '', children }) {
  return (
    <section
      id={id}
      className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${className}`}
    >
      <h2 className="mb-4 flex items-center gap-3 text-xl font-bold tracking-wide text-ink">
        <span className="h-6 w-1.5 rounded-full bg-accent" />
        {title}
      </h2>
      {children}
    </section>
  );
}

export default Section;
