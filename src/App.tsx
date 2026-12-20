import { useState } from 'react';
import questions from '../src/data';

export default function App() {
  const [queNumber, setQueNumber] = useState(0);
  const [score, setScore] = useState(0);
  function handleClick(option: string) {
    if (option === questions[queNumber].answer) {
      //queNumber and score in the updater function have access to the prev values of them so logic in here is a little confusing, it works for now will change later.
      setQueNumber((queNumber) =>
        queNumber === questions.length - 1 ? 0 : queNumber + 1
      );
      setScore((score) => (score === questions.length - 1 ? 0 : score + 1));
    } else {
      setScore(0);
      setQueNumber(0);
    }
  }

  return (
    <section className="min-h-dvh p-4 w-full bg-blue-800/90 flex justify-center items-center">
      <div className="bg-white space-y-6 rounded-3xl  p-7">
        {/* header */}
        <div className="flex justify-between">
          <span className="text-blue-800/80 text-2xl font-bold">BasicQuiz</span>
          <span>Score: {score}</span>
        </div>

        {/* que */}
        <div className="bg-blue-800 text-white text-2xl rounded-2xl px-12 py-16 flex items-center justify-center text-center font-bold max-w-sm ">
          {questions[queNumber].question}
        </div>

        {/* options */}
        <div className="grid gap-3 grid-cols-1 lg:grid-cols-2 ">
          {questions[queNumber].options.map((option) => (
            <button
              key={option}
              onClick={() => handleClick(option)}
              className="bg-zinc-300 rounded-2xl cursor-pointer hover:bg-zinc-400/60 transition-colors font-semibold px-2 py-3"
            >
              {option}
            </button>
          ))}
        </div>

        {/* Rules*/}
        <span className="opacity-50 flex justify-center items-center text-xs text-center sm:text-sm">
          Every correct answer increases your score. One mistake resets it.
        </span>
      </div>
    </section>
  );
}
