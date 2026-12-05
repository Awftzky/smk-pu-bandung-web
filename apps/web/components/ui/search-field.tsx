import { useId, type RefObject } from "react";

export function SearchField({
  label,
  placeholder,
  value,
  onValueChange,
  inputRef,
}: {
  label: string;
  placeholder: string;
  value: string;
  onValueChange: (value: string) => void;
  inputRef: RefObject<HTMLInputElement | null>;
}) {
  const id = useId();

  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-2 block text-sm font-extrabold">
        {label}
      </label>
      <div className="flex min-h-12 items-center gap-3 rounded-md border border-slate-300 bg-white pr-1 pl-3 has-[input:focus-visible]:border-brand-text has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-brand-text">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="size-5 shrink-0 text-brand-text"
        >
          <circle cx="11" cy="11" r="6" />
          <path d="m16 16 4 4" />
        </svg>
        <input
          id={id}
          ref={inputRef}
          type="search"
          autoComplete="off"
          enterKeyHint="search"
          value={value}
          onChange={(event) => onValueChange(event.currentTarget.value)}
          placeholder={placeholder}
          className="min-h-12 min-w-0 flex-1 bg-transparent pr-2 text-base font-semibold placeholder:text-slate-500 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {value && (
          <button
            type="button"
            aria-label="Hapus kata kunci"
            className="grid size-11 shrink-0 place-items-center rounded-sm text-slate-600 hover:bg-orange-50 hover:text-brand-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-text"
            onClick={() => {
              onValueChange("");
              inputRef.current?.focus();
            }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="size-4"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
