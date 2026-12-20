const questions = [
  {
    id: 1,
    question: 'Which keyword declares a constant in JavaScript?',
    options: ['let', 'var', 'const', 'static'],
    answer: 'const',
  },
  {
    id: 2,
    question: 'Which method converts JSON into a JavaScript object?',
    options: [
      'JSON.stringify()',
      'JSON.parse()',
      'JSON.convert()',
      'JSON.object()',
    ],
    answer: 'JSON.parse()',
  },
  {
    id: 3,
    question: 'Which hook manages state in React?',
    options: ['useEffect', 'useRef', 'useState', 'useMemo'],
    answer: 'useState',
  },
  {
    id: 4,
    question: 'Which HTML tag creates a hyperlink?',
    options: ['link', 'a', 'href', 'nav'],
    answer: 'a',
  },
  {
    id: 5,
    question: 'Which CSS property changes text color?',
    options: ['font-color', 'text-color', 'color', 'background'],
    answer: 'color',
  },
  {
    id: 6,
    question: 'Which array method adds an element at the end?',
    options: ['pop()', 'shift()', 'push()', 'unshift()'],
    answer: 'push()',
  },
  {
    id: 7,
    question: 'What does JSX stand for?',
    options: [
      'JavaScript XML',
      'Java Syntax Extension',
      'JavaScript X',
      'JSON XML',
    ],
    answer: 'JavaScript XML',
  },
  {
    id: 8,
    question: 'Which operator checks strict equality?',
    options: ['==', '=', '===', '!='],
    answer: '===',
  },
  {
    id: 9,
    question: 'Which React hook handles side effects?',
    options: ['useState', 'useEffect', 'useContext', 'useId'],
    answer: 'useEffect',
  },
  {
    id: 10,
    question: 'Which CSS layout system is one-dimensional?',
    options: ['Grid', 'Flexbox', 'Table', 'Float'],
    answer: 'Flexbox',
  },
  {
    id: 11,
    question: 'Which method removes the last array element?',
    options: ['shift()', 'slice()', 'pop()', 'splice()'],
    answer: 'pop()',
  },
  {
    id: 12,
    question: 'What is used to pass data to React components?',
    options: ['State', 'Props', 'Hooks', 'Events'],
    answer: 'Props',
  },
  {
    id: 13,
    question: 'Which HTML attribute provides alternative image text?',
    options: ['src', 'title', 'alt', 'href'],
    answer: 'alt',
  },
  {
    id: 14,
    question: 'Which JavaScript method selects an element by ID?',
    options: [
      'querySelector()',
      'getElementById()',
      'getElementsByClassName()',
      'getElement()',
    ],
    answer: 'getElementById()',
  },
  {
    id: 15,
    question: 'Which CSS unit is relative to the root font size?',
    options: ['px', 'em', 'rem', 'vh'],
    answer: 'rem',
  },
  {
    id: 16,
    question:
      'Which React feature prevents unnecessary re-renders by memoizing components?',
    options: ['React.memo', 'useEffect', 'useRef', 'useContext'],
    answer: 'React.memo',
  },
  {
    id: 17,
    question: 'Which array method creates a new transformed array?',
    options: ['forEach()', 'map()', 'reduce()', 'find()'],
    answer: 'map()',
  },
  {
    id: 18,
    question: 'Which HTTP method is commonly used to retrieve data?',
    options: ['POST', 'PUT', 'GET', 'PATCH'],
    answer: 'GET',
  },
  {
    id: 19,
    question: 'Which browser storage persists after closing the browser?',
    options: ['sessionStorage', 'localStorage', 'Cache', 'Cookies'],
    answer: 'localStorage',
  },
  {
    id: 20,
    question:
      'Which React hook stores a mutable value without triggering re-renders?',
    options: ['useState', 'useEffect', 'useMemo', 'useRef'],
    answer: 'useRef',
  },
];
export default questions;