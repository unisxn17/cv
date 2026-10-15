import ExternalLink from './ExternalLink';

function Skills({ skills, practice }) {
  return (
    <section id="skills">
      <h2>Технічні навички</h2>
      <ul>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <h3>Самостійне навчання та практика</h3>
      <ul>
        {practice.map((platform) => (
          <li key={platform.name}>
            <ExternalLink href={platform.url}>{platform.name}</ExternalLink>
            {platform.note && (platform.topics ? ` (${platform.note}):` : `: ${platform.note}`)}
            {platform.topics && (
              <ul>
                {platform.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;
