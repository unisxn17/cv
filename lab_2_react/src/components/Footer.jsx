function Footer({ name, email }) {
  return (
    <footer>
      <p>&copy; 2026 {name}</p>
      <p>Зв'язатися зі мною: <a href={`mailto:${email}`}>{email}</a></p>
    </footer>
  );
}

export default Footer;
