import {
  IFaqItem,
  INavLink,
  IServiceItem,
  ITestimonialItem,
} from '../../shared/interfaces/landing.interface';

export const NAV_LINKS: INavLink[] = [
  { label: 'The Man', path: '#about' },
  { label: 'Services', path: '#practice' },
  { label: 'Friends', path: '#testimonials' },
  { label: 'Truth', path: '#faq' },
];

export const SERVICES: IServiceItem[] = [
  {
    title: 'Code Laundering',
    icon: 'fas fa-money-bill-1-wave',
    description:
      'Need to make that "legacy" spaghetti look like clean architecture? Let\'s clean it up.',
    // Перевод: «Нужно превратить легаси-спагетти в чистую архитектуру? Давайте его "отмоем".»
  },
  {
    title: 'Bug Defense',
    icon: 'fas fa-gavel',
    description:
      "Caught red-handed with a broken build? I'm the guy who sees the fix in the logs. Let's talk deployment.",
    // Перевод: «Поймали с поличным на сломанном билде? Я тот, кто видит фикс в логах. Поговорим о деплое.»
  },
  {
    title: 'DUI (Design Under Influence)',
    icon: 'fas fa-beer-mug-empty',
    description:
      "Site looks like it was designed while impaired? I'll find the CSS that gets your UI back on track.",
    // Перевод: «Сайт выглядит так, будто дизайн рисовали "подшофе"? Я найду тот CSS, который вернет ваш UI в строй.»
  },
  {
    title: 'Publicity Stunts',
    icon: 'fas fa-bullhorn',
    description:
      'Need your landing page to be the talk of the town? I know exactly which animations to "fall" for.',
    // Перевод: «Нужно, чтобы о вашем лендинге говорил весь город? Я точно знаю, в какие анимации стоит влюбиться.»
  },
];

export const TESTIMONIALS: ITestimonialItem[] = [
  {
    text: 'Medok is the best. He got me out of a production crash where even the Senior Devs thought we were doomed. Highly recommended!',
    author: 'Huell Babineaux',
    // Перевод: Медок лучший. Он вытащил меня из такого падения продакшена, где даже сеньоры думали, что нам конец. Очень рекомендую!
  },
  {
    text: "A 'criminal' developer in every sense of the word. He understands the business logic. He gets things done.",
    author: 'Ignacio Varga',
    // Перевод: «Преступный» разработчик в лучшем смысле этого слова. Он понимает бизнес-логику. Он просто делает результат.
  },
  {
    text: "I was facing a 20-day deadline for a simple 'misunderstanding' with an Angular signal. Medok made it disappear in a day. Magic!",
    author: "Brandon 'Badger' Mayhew",
    // Перевод: Мне грозил 20-дневный дедлайн из-за простого «недопонимания» с Angular-сигналом. Медок разрулил всё за день. Магия!
  },
  {
    text: "When the bugs are at your door, you don't need a developer. You need a 'developer'. Medok is that guy.",
    author: 'Jesse Pinkman',
    // Перевод: Когда баги ломятся к тебе в дверь, тебе не нужен просто программист. Тебе нужен «программист». Медок — именно такой парень.
  },
];

export const FAQ_ITEMS: IFaqItem[] = [
  {
    question: 'AM I IN TROUBLE?',
    answer: '"Only if your site is still running on jQuery. Let’s modernize that legacy code before it’s too late."',
    // Перевод: Только если ваш сайт все еще на jQuery. Давайте осовременим этот легаси-код, пока не поздно.
  },
  {
    question: 'HOW MUCH DOES IT COST?',
    answer: '"Can you really put a price on a pixel-perfect UI? (Yes, and I accept bank transfers, crypto, or caffeine)."',
    // Перевод: Можно ли оценить пиксельно-идеальный интерфейс? (Да, и я принимаю переводы, крипту или кофеин).
  },
  {
    question: 'IS THIS CONFIDENTIAL?',
    answer: '"Developer-client privilege is my middle name. Your messy source code is safe with me. No leaks, guaranteed."',
    // Перевод: «Разработчик-клиентская тайна» — моё второе имя. Ваш «грязный» исходный код в безопасности со мной. Никаких утечек, гарантирую.
  },
  {
    question: 'WHY ANGULAR?',
    answer: '"Because you don’t need a simple framework. You need a powerhouse that handles complexity like a pro. That’s why."',
    // Перевод: Потому что вам нужен не просто фреймворк. Вам нужна мощь, которая справляется со сложностью как профи. Вот почему.
  },
  {
    question: 'CAN YOU FIX MY BUG?',
    answer: '"I don’t just fix bugs. I eliminate them. If I can’t find the issue in your console, it doesn’t exist."',
    // Перевод: Я не просто исправляю баги. Я их ликвидирую. Если я не нашел ошибку в вашей консоли — значит, её не существует.
  },
  {
    question: 'WHAT IF I NEED IT YESTERDAY?',
    answer: '"Then you’ve definitely called the right guy. Speed is my specialty. Quality is my obsession. Better call Medok!"',
    // Перевод: Тогда вы точно позвонили по адресу. Скорость — моя специальность. Качество — моя одержимость. Лучше звоните Медоку!
  }
];