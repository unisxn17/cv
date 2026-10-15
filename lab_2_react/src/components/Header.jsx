import ExternalLink from './ExternalLink';

function Header({ person }) {
  return (
    <header>
      <h1>{person.name}</h1>
      <p>{person.title}</p>
      <address>
        <ul>
          <li>Email: <a href={`mailto:${person.email}`}>{person.email}</a></li>
          <li>Телефон: <a href={`tel:${person.phone}`}>{person.phone}</a></li>
          <li>
            Telegram:{' '}
            <ExternalLink href={`https://t.me/${person.telegram}`}>@{person.telegram}</ExternalLink>
          </li>
          <li>{person.location}</li>
        </ul>
      </address>
      <p>Вік: {person.age} років</p>
    </header>
  );
}

export default Header;
