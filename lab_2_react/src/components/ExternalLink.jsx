const tones = {
  light: 'text-teal-700 hover:text-ink dark:text-teal-300 dark:hover:text-white',
  dark: 'text-teal-200 hover:text-white',
};

function ExternalLink({ href, children, tone = 'light' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`font-medium underline-offset-4 transition-colors hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-accent ${tones[tone]}`}
    >
      {children}
      <span className="ml-0.5 text-xs">↗</span>
    </a>
  );
}

export default ExternalLink;
