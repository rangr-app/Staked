import Link from "next/link";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink-line bg-ink-soft">
      <div className="container-x grid gap-8 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            Set the goal. Put money on it. Hit it — or give to a cause you
            believe in. The world&apos;s first expert-led commitment platform.
          </p>
          <p className="mt-4 text-xs text-slate-500">
            Demo experience with mocked data. No real payments, escrow, or
            charity transactions occur.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white">Explore</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li><Link href="/programs" className="hover:text-white">Programs</Link></li>
            <li><Link href="/how-it-works" className="hover:text-white">How It Works</Link></li>
            <li><Link href="/squads" className="hover:text-white">Squads</Link></li>
            <li><Link href="/dashboard" className="hover:text-white">Member demo</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white">Company</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li><Link href="/business" className="hover:text-white">Business model</Link></li>
            <li><Link href="/business#partners" className="hover:text-white">Partner with us</Link></li>
            <li><span className="text-slate-600">getstaked.app</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-line">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-slate-500 sm:flex-row">
          <span>© {new Date().getFullYear()} Staked. All rights reserved.</span>
          <span>Staked donates 3% of revenue to charity — win or lose.</span>
        </div>
      </div>
    </footer>
  );
}
