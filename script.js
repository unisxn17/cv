const VARIANT = 21; // номер у журналі групи

// 1. Інформація про ОС та браузер → localStorage → футер
localStorage.setItem('userAgent', navigator.userAgent);
localStorage.setItem('platform', navigator.platform);
localStorage.setItem('language', navigator.language);
localStorage.setItem('screen', `${screen.width}x${screen.height}`);
localStorage.setItem('cookieEnabled', navigator.cookieEnabled);

let storageText = '';
for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    storageText += `${key}: ${localStorage.getItem(key)}\n`;
}
document.getElementById('storage-info').textContent = storageText;

// 2. Відгуки з JSONPlaceholder
async function loadReviews() {
    const list = document.getElementById('reviews-list');
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`);
        const comments = await response.json();
        list.innerHTML = '';
        comments.forEach((comment) => {
            const item = document.createElement('div');
            item.className = 'review';
            item.innerHTML = '<h3></h3><a></a><p></p>';
            item.querySelector('h3').textContent = comment.name;
            item.querySelector('a').textContent = comment.email;
            item.querySelector('a').href = `mailto:${comment.email}`;
            item.querySelector('p').textContent = comment.body;
            list.append(item);
        });
    } catch (error) {
        list.textContent = 'Не вдалося завантажити відгуки.';
    }
}
loadReviews();

// 3. Модальне вікно через 1 хвилину
const modal = document.getElementById('modal');
setTimeout(() => {
    modal.hidden = false;
}, 60000);
document.getElementById('modal-close').addEventListener('click', () => {
    modal.hidden = true;
});

// 4. Денна / нічна тема
const themeButton = document.getElementById('theme-toggle');

function setTheme(isDark) {
    document.body.classList.toggle('dark', isDark);
    themeButton.textContent = isDark ? '☀️ Денна тема' : '🌙 Нічна тема';
}

const hours = new Date().getHours();
setTheme(hours < 7 || hours >= 21); // день: 07:00–21:00

themeButton.addEventListener('click', () => {
    setTheme(!document.body.classList.contains('dark'));
});
