import Link from 'next/link';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-[var(--cream)] pt-16 pb-8 mt-auto">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-[var(--ink-2)]">
          <div className="space-y-4">
            <Logo light />
            <p className="text-[var(--muted-dk)] text-sm leading-relaxed max-w-sm">
              Algerian agri-food exporter specializing in premium dates, olive oil, and food staples for international buyers.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-medium uppercase tracking-wider text-[var(--cream)]">Quick Links</h4>
            <ul className="space-y-2 text-sm text-[var(--muted-dk)]">
              <li><Link href="/products" className="hover:text-[var(--amber-lt)]">Product Range</Link></li>
              <li><Link href="/quality" className="hover:text-[var(--amber-lt)]">Quality Standards</Link></li>
              <li><Link href="/about" className="hover:text-[var(--amber-lt)]">About GM FOOD</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-medium uppercase tracking-wider text-[var(--cream)]">Contact</h4>
            <ul className="space-y-2 text-sm text-[var(--muted-dk)]">
              <li>Email: <a href="mailto:commercial@gmfoodexport.com" className="hover:text-[var(--amber-lt)]">commercial@gmfoodexport.com</a></li>
              <li>WhatsApp: <a href="https://wa.me/213560435231" className="hover:text-[var(--amber-lt)]">+213 560 43 52 31</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 text-center text-xs text-[var(--muted-dk)]">
          <p>© {new Date().getFullYear()} EURL GM FOOD. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}