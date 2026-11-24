function Footer({ name, email }) {
  return (
    <footer className="bg-ink py-6 text-center text-sm text-slate-300">
      <p>&copy; 2026 {name}</p>
      <p className="mt-1">
        Зв'язатися зі мною:{' '}
        <a href={`mailto:${email}`} className="font-medium text-teal-300 hover:text-white hover:underline">
          {email}
        </a>
      </p>
    </footer>
  );
}

export default Footer;
