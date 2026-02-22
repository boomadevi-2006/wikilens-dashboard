const faqData = [
  {
    id: 'react-1',
    question: 'What is React?',
    answer:
      "React is a JavaScript library for building user interfaces. It lets you create reusable UI components that update efficiently when your data changes. Created by Facebook, it's maintained by Meta and a large community.",
  },
  {
    id: 'react-2',
    question: 'What are React Hooks?',
    answer:
      'Hooks are functions that let you use state and other React features in functional components. The most common are useState (for state), useEffect (for side effects), and useRef (for DOM references). Introduced in React 16.8.',
  },
  {
    id: 'react-3',
    question: "What’s the difference between state and props?",
    answer:
      'Props are data passed FROM a parent TO a child component — they are read-only. State is data managed WITHIN a component — it can be changed using useState. When state changes, the component re-renders.',
  },
  {
    id: 'react-4',
    question: 'What is JSX?',
    answer:
      'JSX stands for JavaScript XML. It lets you write HTML-like code inside JavaScript. Behind the scenes, JSX is converted to React.createElement() calls by the bundler.',
  },
  {
    id: 'react-5',
    question: 'Why do lists need keys?',
    answer:
      'Keys help React identify which items changed, were added, or removed. Without keys, React re-renders every item. With unique keys, React only updates what actually changed — making the app faster.',
  },
];

export default faqData;
