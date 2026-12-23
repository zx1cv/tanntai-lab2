export default function Button({ children }) {
  const buttonClassName =
    "cursor-pointer rounded-full bg-stone-900 px-5 py-2 text-sm font-medium text-white transition-all duration-150 hover:bg-brand-700 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900";

  return (
    <button type="button" className={buttonClassName}>
      {children}
    </button>
  );
}
