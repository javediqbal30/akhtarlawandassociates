export default function Eyebrow({ children, dark = false }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className={`h-[6px] w-[6px] rounded-full ${dark ? 'bg-lime' : 'bg-forest'}`} />
      <span
        className={`font-mono text-xs uppercase tracking-[0.3em] ${
          dark ? 'text-lime' : 'text-forest'
        }`}
      >
        {children}
      </span>
    </div>
  );
}
