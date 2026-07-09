import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-5 py-8">
      <section className="space-y-7">
        <div>
          <p className="text-sm font-black uppercase tracking-wide text-teal-700">
            Word-chain clue puzzle
          </p>
          <h1 className="mt-3 text-6xl font-black leading-none text-slate-950">
            ClueChain
          </h1>
          <p className="mt-5 text-lg font-semibold leading-8 text-slate-700">
            Solve five clue-packed words where each answer links into the next.
            Shared letters stay on the board, so every correct guess builds the chain.
          </p>
        </div>

        <Link
          href="/play"
          className="flex h-16 w-full items-center justify-center rounded-lg bg-slate-950 px-6 text-lg font-black text-white shadow-lg shadow-slate-900/25 transition active:scale-[0.98]"
        >
          Start Game
        </Link>
      </section>
    </main>
  );
}
