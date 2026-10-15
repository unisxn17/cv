import Header from './components/Header';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Languages from './components/Languages';
import Footer from './components/Footer';
import {
  person,
  about,
  education,
  skills,
  practice,
  experience,
  projects,
  languages,
} from './data/cv';

function App() {
  return (
    <>
      <Header person={person} />
      <main>
        <About paragraphs={about} />
        <Education items={education} />
        <Skills skills={skills} practice={practice} />
        <Experience jobs={experience} />
        <Projects items={projects} />
        <Languages items={languages} />
      </main>
      <Footer name={person.name} email={person.email} />
    </>
  );
}

export default App;
