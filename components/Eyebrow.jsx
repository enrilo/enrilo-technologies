/** Small pill label shown above a section heading. */
export default function Eyebrow({ children }) {
  return (
    <span className="inline-flex w-fit items-center rounded-full border border-brass/40 bg-brass/10 px-4 py-1.5 font-serif font-semibold text-[1.14rem] text-brassdark">
      {children}
    </span>
  );
}
