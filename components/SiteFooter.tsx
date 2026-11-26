import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-200">
          <div className="md:col-span-5 space-y-3">
            <Link
              href="/"
              className="font-display text-lg font-bold tracking-tight text-slate-900 inline-block"
            >
              Kestrel Studio
            </Link>
            <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
              Independent web engineering practice designing and shipping high-speed Next.js
              applications, component systems, and headless commerce storefronts.
            </p>
            <p className="text-xs text-slate-500">
              Zurich, Switzerland · London, United Kingdom
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold tracking-wide text-slate-900">Pages</h2>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/" className="hover:text-slate-900 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-slate-900 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-slate-900 transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-slate-900 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs font-semibold tracking-wide text-slate-900">Direct Inquiries</h2>
            <p className="text-sm text-slate-600">
              New project briefs and technical audits:{' '}
              <a
                href="mailto:hello@kestrelstudio.dev"
                className="text-[#1E40AF] font-medium hover:underline"
              >
                hello@kestrelstudio.dev
              </a>
            </p>
            <p className="text-xs text-slate-500">
              Booking Q1 & Q2 engineering sprints · Response within 1 business day
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Kestrel Studio GmbH. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/services" className="hover:text-slate-900 transition-colors">
              Scope Estimator
            </Link>
            <Link href="/work" className="hover:text-slate-900 transition-colors">
              Case Studies
            </Link>
            <Link href="/contact" className="hover:text-slate-900 transition-colors">
              Book Discovery Call
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
