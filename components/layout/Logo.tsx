import Link from 'next/link';

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3 group">
      <svg viewBox="0 0 120 120" className="w-9 h-9 shrink-0">
        <circle cx="58" cy="72" r="40" fill="#D95F2B" />
        <path d="M66 34 C 78 20 96 22 100 28 C 96 42 80 46 68 38 Z" fill="#7FA05A" />
      </svg>
      <span className="font-medium text-xl tracking-[0.4px]">
        <span className={light ? "text-[#F7EEDE]" : "text-[#2A1D16]"}>GM </span>
        <span className="text-[#C4402E]">FOOD</span>
      </span>
    </Link>
  );
}