export const person = {
  name: 'Тертичний Максим Дмитрович',
  title: 'Студент спеціальності «Кібербезпека та захист інформації»',
  age: 19,
  location: 'Україна, Львів',
  email: 'mterticnyj@gmail.com',
  phone: '+380989102991',
  telegram: 'txllme',
};

export const about = [
  'Навчаюся в Національному університеті «Львівська політехніка» за спеціальністю F5 «Кібербезпека та захист інформації».',
  'Брав участь у Sikorsky CTF та VuwCTF 2026. Розвиваюся в різних напрямках кібербезпеки. Маю досвід фрилансу у веброзробці. Шукаю стажування або junior-позицію у сфері кібербезпеки.',
];

export const education = [
  {
    institution: 'Національний університет «Львівська політехніка»',
    specialty: 'F5 «Кібербезпека та захист інформації»',
    status: 'студент',
  },
];

export const skills = [
  'Робота з Linux/Unix/Windows системами',
  'Мови та інструменти: Python, PyCharm (IDE), Bash, Git',
  'Мережі: модель OSI, стек TCP/IP, Wireshark, nmap',
  'Віртуалізація: VirtualBox, UTM',
  'Цифрова криміналістика: Autopsy',
];

export const practice = [
  {
    name: 'picoCTF / CyLab',
    url: 'https://picoctf.org',
    note: 'Forensics',
    topics: [
      'дискові образи',
      'мережевий трафік (pcap)',
      'метадані та аналіз файлів',
      'логи evtx',
      'стеганографія',
    ],
  },
  { name: 'HackTheBox', url: 'https://www.hackthebox.com' },
  { name: 'OverTheWire: Bandit', url: 'https://overthewire.org/wargames/bandit/' },
  { name: 'Codewars', url: 'https://www.codewars.com', note: 'Python' },
];

export const experience = [
  {
    role: 'Фриланс: веброзробка (WordPress)',
    tasks: [
      {
        text: 'Правки та супровід сайтів',
        links: ['kyivdigital.shop', 'mdmu.com.ua', 'iot.kyiv.digital'],
      },
      {
        text: 'Підготовка даних для часткового перенесення з CMS Umbraco до WordPress, доопрацювання окремих блоків сайту',
        links: ['klitschkofoundation.org'],
      },
      {
        text: 'Переробка та підтримка інтернет-магазину',
        links: ['silkrouteflavors.ie'],
      },
      { text: 'Створення landing pages', links: [] },
    ],
  },
];

export const projects = [];

export const languages = [
  { name: 'Українська', level: 'Вільно' },
  { name: 'Англійська', level: 'B1' },
];
