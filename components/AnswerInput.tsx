type AnswerInputProps = {
  value: string;
  error: string | null;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onClue: () => void;
  clueButtonText: string;
  canRevealClue: boolean;
};

export function AnswerInput({
  value,
  error,
  onChange,
  onSubmit,
  onClue,
  clueButtonText,
  canRevealClue
}: AnswerInputProps) {
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <label className="block">
        <span className="mb-2 block text-sm font-bold text-slate-700">Answer</span>
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete="off"
          autoCapitalize="characters"
          maxLength={12}
          className="h-14 w-full rounded-lg border-2 border-slate-300 bg-white px-4 text-center text-2xl font-black uppercase tracking-[0.18em] text-slate-950 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
          placeholder="___"
        />
      </label>

      {error ? (
        <p role="alert" className="rounded-md bg-rose-50 px-3 py-2 text-sm font-bold text-rose-700">
          {error}
        </p>
      ) : null}

      <div className="grid grid-cols-[1fr_auto] gap-3">
        <button
          type="submit"
          className="h-14 rounded-lg bg-slate-950 px-5 text-base font-black text-white shadow-lg shadow-slate-900/20 transition active:scale-[0.98]"
        >
          Submit
        </button>
        <button
          type="button"
          onClick={onClue}
          disabled={!canRevealClue}
          className="h-14 rounded-lg border-2 border-slate-300 bg-white px-5 text-base font-black text-slate-900 transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {clueButtonText}
        </button>
      </div>
    </form>
  );
}
