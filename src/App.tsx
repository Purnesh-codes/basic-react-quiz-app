export default function App() {
  return (
    <section className="min-h-dvh p-4 w-full bg-blue-800/90 flex justify-center items-center">
      <div className="bg-white space-y-6 rounded-3xl  p-7">
        {/* header */}
        <div className="flex justify-between">
          <span className="text-blue-800/80 text-2xl font-bold">BasicQuiz</span>
          <span>Score: 2</span>
        </div>

        {/* que */}
        <div className="bg-blue-800 text-white text-3xl rounded-2xl px-12 py-16 flex items-center justify-center text-center font-bold max-w-sm ">
          Question goes here...
        </div>

        {/* options */}
        <div className="grid gap-3 grid-cols-1 lg:grid-cols-2 ">
          <button className="bg-zinc-300 rounded-2xl cursor-pointer hover:bg-zinc-400/60 transition-colors font-semibold px-2 py-3">
            Option1
          </button>
          <button className="bg-zinc-300 rounded-2xl cursor-pointer hover:bg-zinc-400/60 transition-colors font-semibold px-2 py-3">
            Option2
          </button>
          <button className="bg-zinc-300 rounded-2xl cursor-pointer hover:bg-zinc-400/60 transition-colors font-semibold px-2 py-3">
            Option3
          </button>
          <button className="bg-zinc-300 rounded-2xl cursor-pointer hover:bg-zinc-400/60 transition-colors font-semibold px-2 py-3">
            Option4
          </button>
        </div>

        {/* Rules*/}
        <span className="opacity-50 flex justify-center items-center text-xs text-center sm:text-sm">
          Every correct answer increases your score. One mistake resets it.
        </span>
      </div>
    </section>
  );
}
