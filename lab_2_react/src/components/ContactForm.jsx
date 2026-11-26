import { useEffect, useState } from 'react';
import { FORMSPREE_URL } from '../config';

const inputClass = 'mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  // Відкрити модальне вікно через 1 хвилину
  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 60000);
    return () => clearTimeout(timer);
  }, []);

  return (
    isOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900">
          <h2 className="mb-4 text-2xl font-bold text-ink dark:text-white">Зворотний зв'язок</h2>
          <form action={FORMSPREE_URL} method="POST" className="flex flex-col gap-3 text-sm font-semibold">
            <label>
              Ім'я
              <input type="text" name="name" required className={inputClass} />
            </label>
            <label>
              Email
              <input type="email" name="email" required className={inputClass} />
            </label>
            <label>
              Номер телефону
              <input type="tel" name="phone" className={inputClass} />
            </label>
            <label>
              Повідомлення
              <textarea name="message" rows="4" required className={inputClass} />
            </label>
            <div className="flex gap-3">
              <button type="submit" className="flex-1 rounded-full bg-accent px-5 py-2 font-bold text-ink">
                Надіслати
              </button>
              <button type="button" onClick={() => setIsOpen(false)} className="rounded-full border border-slate-300 px-5 py-2">
                Закрити
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  );
}

export default ContactForm;
