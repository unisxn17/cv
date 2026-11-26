import { useEffect, useState } from 'react';
import Section from './Section';
import { VARIANT } from '../config';

function Reviews() {
  const [comments, setComments] = useState([]);

  // Отримати відгуки один раз — при монтуванні компонента
  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`)
      .then((res) => res.json())
      .then((data) => setComments(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <Section id="reviews" title="Відгуки попередніх роботодавців" className="md:col-span-3">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {comments.map((comment) => (
          <article key={comment.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
            <h3 className="font-semibold text-slate-900 dark:text-white">{comment.name}</h3>
            <a href={`mailto:${comment.email}`} className="text-xs text-teal-700 dark:text-teal-300">
              {comment.email}
            </a>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{comment.body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

export default Reviews;
