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
    <div className="flex min-h-screen flex-col bg-slate-100 font-sans text-slate-800 antialiased">
      <Header person={person} />
      <main className="mx-auto my-10 grid w-full max-w-5xl flex-1 grid-cols-1 items-start gap-6 px-4 md:grid-cols-3">
        <About paragraphs={about} />
        <div className="flex flex-col gap-6">
          <Education items={education} />
          <Languages items={languages} />
        </div>
        <Skills skills={skills} practice={practice} />
        <Experience jobs={experience} />
        <Projects items={projects} />
      </main>
      <Footer name={person.name} email={person.email} />
    </div>
  );
}

export default App;
