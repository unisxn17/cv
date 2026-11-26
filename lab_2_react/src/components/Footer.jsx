import { useEffect, useState } from 'react';

function Footer({ name, email }) {
  const [systemInfo, setSystemInfo] = useState({ userAgent: '', platform: '' });

  // При монтуванні: зберегти дані в localStorage і прочитати їх звідти
  useEffect(() => {
    localStorage.setItem('userAgent', navigator.userAgent);
    localStorage.setItem('platform', navigator.platform);
    setSystemInfo({
      userAgent: localStorage.getItem('userAgent'),
      platform: localStorage.getItem('platform'),
    });
  }, []);

  return (
    <footer className="bg-ink py-6 text-center text-sm text-slate-300 dark:bg-black">
      <p>&copy; 2026 {name}</p>
      <p className="mt-1">
        Зв'язатися зі мною:{' '}
        <a href={`mailto:${email}`} className="font-medium text-teal-300 hover:text-white hover:underline">
          {email}
        </a>
      </p>
      <div className="mx-auto mt-4 max-w-5xl px-4 text-left font-mono text-xs">
        <p>userAgent: {systemInfo.userAgent}</p>
        <p>platform: {systemInfo.platform}</p>
      </div>
    </footer>
  );
}

export default Footer;
