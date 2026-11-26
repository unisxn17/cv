import { useEffect, useState } from 'react';
import Header from './components/Header';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Languages from './components/Languages';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import {
  person,
  about,
  education,
  skills,
  practice,
  experience,
  languages,
} from './data/cv';

// Денна тема: 07:00–21:00, нічна — увесь інший час
function getThemeByTime() {
  const hours = new Date().getHours();
  return hours >= 7 && hours < 21 ? 'light' : 'dark';
}

function App() {
  const [theme, setTheme] = useState('light');

  // Автоматичне перемикання за часом при першому завантаженні
  useEffect(() => {
    setTheme(getThemeByTime());
  }, []);

  // Застосування теми: клас dark на елементі <body>
  useEffect(() => {
    document.body.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 font-sans text-slate-800 antialiased transition-colors duration-300 dark:bg-slate-950 dark:text-slate-200">
      <Header person={person} theme={theme} onToggleTheme={toggleTheme} />
      <main className="mx-auto my-10 grid w-full max-w-5xl flex-1 grid-cols-1 content-start items-start gap-6 px-4 md:grid-cols-3">
        <About paragraphs={about} />
        <div className="flex flex-col gap-6">
          <Education items={education} />
          <Languages items={languages} />
        </div>
        <Skills skills={skills} practice={practice} />
        <Experience jobs={experience} />
        <Reviews />
      </main>
      <Footer name={person.name} email={person.email} />
      <ContactForm />
    </div>
  );
}

export default App;
